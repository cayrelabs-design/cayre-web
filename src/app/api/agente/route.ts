import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { agenteSimulado } from '@/lib/agente/activo';
import { SISTEMA } from '@/lib/agente/conocimiento';
import { esquemaContacto } from '@/lib/agente/contacto';
import { dejaPasar } from '@/lib/agente/freno';
import { MAX_CARACTERES, MAX_CARACTERES_AGENTE, MAX_REUNIONES_POR_CONEXION, MAX_TURNOS } from '@/lib/agente/limites';
import { baseConfigurada, consultasRecientes, guardarConsulta, huellaDeIp } from '@/lib/consultas-db';

/**
 * La puerta por la que el chat de la web le habla al asesor.
 *
 * Es una dirección pública que gasta plata con cada respuesta, así que antes
 * de llamar a la inteligencia artificial pasa cinco controles, en este orden:
 *
 *  1. Que el pedido venga de nuestra propia web (no de otra página).
 *  2. Que la conexión no esté mandando mensajes sin parar.
 *  3. Que el pedido tenga la forma y el tamaño esperados, con el nombre y el
 *     teléfono que el visitante dejó para empezar.
 *  4. Que la conversación no haya pasado el máximo de mensajes.
 *  5. Que la clave esté cargada.
 *
 * Los controles se prueban con `node scripts/probar-agente.mjs` (se los ve
 * rechazar uno por uno). El techo final del gasto no está acá: es el límite
 * mensual de la cuenta de la inteligencia artificial (docs/AGENTE.md).
 *
 * Qué se guarda: el contacto (lo guarda `iniciarChat`, al empezar) y, si el
 * visitante acepta una reunión, el pedido con un resumen corto. Lo que escribe
 * el visitante no se guarda ni se registra. Solo se anota cuántas unidades de
 * texto consumió cada respuesta, para medir el costo.
 */
export const runtime = 'nodejs';
export const maxDuration = 60;

// El modelo más capaz de la línea Opus. Cambiarlo es decisión del dueño (costo
// contra calidad): es esta línea y nada más.
const MODELO = 'claude-opus-5-5';

const esquema = z.object({
  contacto: esquemaContacto,
  // La ventana avisa si en esta conversación ya se anotó la reunión, para no
  // anotarla dos veces. Si alguien lo falsea, lo frena el tope por conexión.
  reunionAnotada: z.boolean().optional(),
  mensajes: z
    .array(
      z.discriminatedUnion('rol', [
        z.object({ rol: z.literal('visitante'), texto: z.string().trim().min(1).max(MAX_CARACTERES) }),
        z.object({ rol: z.literal('agente'), texto: z.string().trim().min(1).max(MAX_CARACTERES_AGENTE) }),
      ]),
    )
    .min(1)
    .max(MAX_TURNOS * 2),
});

const SIN_RESPUESTA =
  'Eso prefiero que lo veas con una persona del equipo. Tocá «Seguir por WhatsApp», acá abajo, y te atienden.';
const REUNION_ANOTADA =
  'Listo, quedó anotado tu pedido de reunión. Un ejecutivo de Valtus te va a contactar al número que dejaste para confirmar el horario.';

/**
 * Lo único que el asesor puede hacer además de conversar: dejar anotado que
 * el visitante quiere una reunión. No agenda ni confirma un horario: avisa al
 * equipo, y una persona lo confirma.
 */
const ANOTAR_REUNION: Anthropic.Beta.BetaTool = {
  name: 'anotar_reunion',
  description:
    'Deja anotado para el equipo comercial de Valtus que el visitante aceptó tener una reunión con un ejecutivo. Usala una sola vez por conversación, cuando el visitante ya dijo que sí y te dio una preferencia de día y horario (aunque sea amplia, como "cualquier tarde"). El nombre y el teléfono ya están guardados: no los pidas ni los incluyas. La herramienta no reserva un horario: el ejecutivo llama o escribe para confirmarlo.',
  strict: true,
  input_schema: {
    type: 'object',
    properties: {
      cuando: { type: 'string', description: 'El día y el horario que prefiere, con sus palabras. Por ejemplo: "martes o miércoles por la tarde".' },
      empresa: { type: ['string', 'null'], description: 'El nombre de la empresa del visitante, si lo dijo. Si no lo dijo, null.' },
      tema: { type: 'string', description: 'Qué servicio o plataforma de Valtus le interesa, en pocas palabras.' },
      resumen: {
        type: 'string',
        description: 'Dos o tres oraciones para el ejecutivo: qué vende la empresa, qué le está complicando y qué se habló. Sin datos sensibles.',
      },
    },
    required: ['cuando', 'empresa', 'tema', 'resumen'],
    additionalProperties: false,
  },
};

const esquemaReunion = z.object({
  cuando: z.string().trim().min(1).max(200),
  empresa: z.string().trim().max(120).nullable(),
  tema: z.string().trim().min(1).max(200),
  resumen: z.string().trim().min(1).max(1200),
});

function rechazo(estado: number, codigo: string, mensaje: string) {
  return Response.json({ error: codigo, mensaje }, { status: estado });
}

/** Un navegador siempre avisa desde qué sitio sale un pedido de este tipo. */
function vieneDeNuestraWeb(pedido: Request) {
  const origen = pedido.headers.get('origin');
  const anfitrion = pedido.headers.get('x-forwarded-host') ?? pedido.headers.get('host');
  if (!origen || !anfitrion) return false;
  try {
    return new URL(origen).host === anfitrion;
  } catch {
    return false;
  }
}

function direccionDe(pedido: Request) {
  return pedido.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? pedido.headers.get('x-real-ip') ?? null;
}

/** La conexión, sin guardar la dirección: se guarda una huella que no se puede revertir. */
function huellaDeConexion(pedido: Request) {
  return createHash('sha256')
    .update(direccionDe(pedido) ?? 'sin-direccion')
    .digest('hex')
    .slice(0, 32);
}

/**
 * Guarda el pedido de reunión en la lista de consultas, la misma que mira el
 * equipo. Devuelve si quedó guardado: el asesor solo le dice al visitante que
 * "quedó anotado" cuando esto devuelve verdadero.
 */
async function anotarReunion(entrada: unknown, contacto: { nombre: string; telefono: string }, pedido: Request): Promise<boolean> {
  const leido = esquemaReunion.safeParse(entrada);
  if (!leido.success) return false;
  const r = leido.data;

  const ipHash = huellaDeIp(direccionDe(pedido));
  const consulta = {
    nombre: contacto.nombre,
    empresa: r.empresa || null,
    telefono: contacto.telefono,
    email: null,
    mensaje: `[Chat · pide reunión] Cuándo: ${r.cuando}. Le interesa: ${r.tema}. ${r.resumen}`.slice(0, 2000),
    ipHash,
  };

  if (!baseConfigurada()) {
    // En la computadora, sin base, se ensaya. En producción nunca se finge.
    if (process.env.NODE_ENV === 'development') {
      console.info('[pedido de reunión simulado: falta configurar Supabase]', consulta);
      return true;
    }
    console.error('[agente] no se anotó la reunión: la base no está configurada');
    return false;
  }

  try {
    if (ipHash && (await consultasRecientes(ipHash)) >= MAX_REUNIONES_POR_CONEXION) return false;
    await guardarConsulta(consulta);
    return true;
  } catch (e) {
    console.error('[agente] no se anotó la reunión', e);
    return false;
  }
}

export async function POST(pedido: Request) {
  if (!vieneDeNuestraWeb(pedido)) {
    return rechazo(403, 'origen', 'Este chat solo funciona desde la web de Valtus.');
  }

  if (!dejaPasar(huellaDeConexion(pedido))) {
    return rechazo(429, 'freno', 'Recibimos muchos mensajes seguidos. Probá de nuevo en unos minutos o seguí por WhatsApp.');
  }

  let cuerpo: unknown;
  try {
    const crudo = await pedido.text();
    if (crudo.length > 60_000) return rechazo(413, 'tamano', 'El mensaje es demasiado largo.');
    cuerpo = JSON.parse(crudo);
  } catch {
    return rechazo(400, 'forma', 'No pudimos leer el mensaje.');
  }

  const leido = esquema.safeParse(cuerpo);
  if (!leido.success) return rechazo(400, 'forma', 'No pudimos leer el mensaje.');
  const { contacto, mensajes } = leido.data;
  let reunion = leido.data.reunionAnotada === true;

  // La conversación empieza y termina con el visitante: el saludo del asesor
  // es un texto fijo de la ventana y no viaja.
  if (mensajes[0].rol !== 'visitante' || mensajes[mensajes.length - 1].rol !== 'visitante') {
    return rechazo(400, 'forma', 'No pudimos leer el mensaje.');
  }
  if (mensajes.filter((m) => m.rol === 'visitante').length > MAX_TURNOS) {
    return rechazo(409, 'tope', 'Llegamos al máximo de esta conversación. Sigamos por WhatsApp.');
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    // Sin clave, en la computadora de desarrollo se puede ensayar la ventana,
    // incluido el pedido de reunión (escribiendo la palabra "reunión").
    if (agenteSimulado()) {
      const ultimo = mensajes[mensajes.length - 1].texto;
      if (!reunion && /reuni[oó]n/i.test(ultimo)) {
        const anotada = await anotarReunion(
          { cuando: 'A confirmar', empresa: null, tema: 'Ensayo', resumen: 'Pedido de reunión de ensayo, sin inteligencia artificial.' },
          contacto,
          pedido,
        );
        return Response.json({ texto: anotada ? REUNION_ANOTADA : SIN_RESPUESTA, reunion: anotada });
      }
      return Response.json({
        texto: 'Respuesta de ensayo: el asesor todavía no está conectado a la inteligencia artificial.',
        reunion,
      });
    }
    return rechazo(503, 'apagado', 'El chat no está disponible en este momento. Escribinos por WhatsApp.');
  }

  // Un solo reintento y un plazo corto: el visitante está esperando.
  const cliente = new Anthropic({ maxRetries: 1, timeout: 45_000 });

  // El nombre viaja adelante del primer mensaje, no en las instrucciones: así
  // las instrucciones siguen siendo idénticas para todos y se leen de memoria.
  const conversacion: Anthropic.Beta.BetaMessageParam[] = mensajes.map((m, i) => ({
    role: m.rol === 'visitante' ? ('user' as const) : ('assistant' as const),
    content: i === 0 ? `[El visitante se presentó como ${contacto.nombre} y ya dejó su teléfono.]\n\n${m.texto}` : m.texto,
  }));

  try {
    // Dos vueltas como mucho: la respuesta y, si el asesor anota una reunión,
    // la respuesta que le sigue.
    for (let vuelta = 0; vuelta < 2; vuelta += 1) {
      const respuesta = await cliente.beta.messages.create({
        model: MODELO,
        // Alcanza para pensar y contestar corto. Es un tope de gasto por respuesta.
        max_tokens: 2000,
        // Esfuerzo bajo: una conversación comercial no necesita razonamiento largo.
        output_config: { effort: 'low' },
        // Si el modelo declina por una regla de seguridad, otro toma el pedido
        // en la misma llamada en vez de dejar al visitante sin respuesta.
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        // Las instrucciones y la herramienta son siempre idénticas: se guardan
        // en memoria y la lectura de cada mensaje siguiente sale mucho más barata.
        system: [{ type: 'text', text: SISTEMA, cache_control: { type: 'ephemeral' } }],
        tools: [ANOTAR_REUNION],
        messages: conversacion,
      });

      const uso = respuesta.usage;
      console.info(
        `[agente] entrada ${uso.input_tokens} · de memoria ${uso.cache_read_input_tokens ?? 0} · a memoria ${uso.cache_creation_input_tokens ?? 0} · salida ${uso.output_tokens}`,
      );

      if (respuesta.stop_reason === 'refusal') return Response.json({ texto: SIN_RESPUESTA, reunion });

      const texto = respuesta.content
        .flatMap((bloque) => (bloque.type === 'text' ? [bloque.text] : []))
        .join('')
        .trim();
      const llamadas = respuesta.content.filter((bloque) => bloque.type === 'tool_use');

      // Solo se ejecuta un pedido que llegó entero (no uno cortado por el tope
      // de largo), y solo en la primera vuelta.
      if (respuesta.stop_reason !== 'tool_use' || llamadas.length === 0 || vuelta === 1) {
        return Response.json({ texto: texto || (reunion ? REUNION_ANOTADA : SIN_RESPUESTA), reunion });
      }

      const resultados: Anthropic.Beta.BetaToolResultBlockParam[] = [];
      for (const llamada of llamadas) {
        if (llamada.name !== ANOTAR_REUNION.name) {
          resultados.push({ type: 'tool_result', tool_use_id: llamada.id, content: 'Esa herramienta no existe.', is_error: true });
        } else if (reunion) {
          resultados.push({ type: 'tool_result', tool_use_id: llamada.id, content: 'La reunión ya estaba anotada en esta conversación. No hace falta anotarla de nuevo.' });
        } else if (await anotarReunion(llamada.input, contacto, pedido)) {
          reunion = true;
          resultados.push({
            type: 'tool_result',
            tool_use_id: llamada.id,
            content: 'Anotado. El equipo comercial ya tiene el pedido. Decile que un ejecutivo lo va a contactar al número que dejó para confirmar el horario.',
          });
        } else {
          resultados.push({
            type: 'tool_result',
            tool_use_id: llamada.id,
            content: 'No se pudo anotar. No le digas que quedó anotado: pedile que escriba por «Seguir por WhatsApp», debajo del chat, para coordinar la reunión.',
            is_error: true,
          });
        }
      }

      // Lo que contestó el modelo vuelve tal cual, sin tocar: así lo exige la
      // inteligencia artificial para seguir la misma respuesta.
      conversacion.push({ role: 'assistant', content: respuesta.content }, { role: 'user', content: resultados });
    }
    return Response.json({ texto: reunion ? REUNION_ANOTADA : SIN_RESPUESTA, reunion });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error('[agente] la clave de la inteligencia artificial no es válida o no tiene permiso');
      return rechazo(503, 'apagado', 'El chat no está disponible en este momento. Escribinos por WhatsApp.');
    }
    if (error instanceof Anthropic.RateLimitError) {
      return rechazo(503, 'ocupado', 'Hay mucha gente escribiendo. Probá de nuevo en un momento o seguí por WhatsApp.');
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`[agente] error ${error.status ?? 'de conexión'} de la inteligencia artificial`);
      return rechazo(502, 'falla', 'No pude contestar. Probá de nuevo o seguí por WhatsApp.');
    }
    throw error;
  }
}
