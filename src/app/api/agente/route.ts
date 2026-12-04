import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { agenteSimulado } from '@/lib/agente/activo';
import { SISTEMA } from '@/lib/agente/conocimiento';
import { dejaPasar } from '@/lib/agente/freno';
import { MAX_CARACTERES, MAX_CARACTERES_AGENTE, MAX_TURNOS } from '@/lib/agente/limites';

/**
 * La puerta por la que el chat de la web le habla al agente.
 *
 * Es una dirección pública que gasta plata con cada respuesta, así que antes
 * de llamar a la inteligencia artificial pasa cinco controles, en este orden:
 *
 *  1. Que el pedido venga de nuestra propia web (no de otra página).
 *  2. Que la conexión no esté mandando mensajes sin parar.
 *  3. Que el pedido tenga la forma y el tamaño esperados.
 *  4. Que la conversación no haya pasado el máximo de mensajes.
 *  5. Que la clave esté cargada.
 *
 * Los controles se prueban con `node scripts/probar-agente.mjs` (se los ve
 * rechazar uno por uno). El techo final del gasto no está acá: es el límite
 * mensual de la cuenta de la inteligencia artificial (docs/AGENTE.md).
 *
 * No se guarda ni se registra lo que escribe el visitante. Solo se anota
 * cuántas unidades de texto consumió cada respuesta, para medir el costo.
 */
export const runtime = 'nodejs';
export const maxDuration = 60;

// El modelo más capaz de la línea Opus. Cambiarlo es decisión del dueño (costo
// contra calidad): es esta línea y nada más.
const MODELO = 'claude-opus-5-5';

const esquema = z.object({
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

/** La conexión, sin guardar la dirección: se guarda una huella que no se puede revertir. */
function huellaDeConexion(pedido: Request) {
  const direccion = pedido.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? pedido.headers.get('x-real-ip') ?? 'sin-direccion';
  return createHash('sha256').update(direccion).digest('hex').slice(0, 32);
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
  const { mensajes } = leido.data;

  // La conversación empieza y termina con el visitante: el saludo del agente
  // es un texto fijo de la ventana y no viaja.
  if (mensajes[0].rol !== 'visitante' || mensajes[mensajes.length - 1].rol !== 'visitante') {
    return rechazo(400, 'forma', 'No pudimos leer el mensaje.');
  }
  if (mensajes.filter((m) => m.rol === 'visitante').length > MAX_TURNOS) {
    return rechazo(409, 'tope', 'Llegamos al máximo de esta conversación. Sigamos por WhatsApp.');
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    // Sin clave, en la computadora de desarrollo se puede ensayar la ventana.
    if (agenteSimulado()) {
      return Response.json({ texto: 'Respuesta de ensayo: el agente todavía no está conectado a la inteligencia artificial.' });
    }
    return rechazo(503, 'apagado', 'El chat no está disponible en este momento. Escribinos por WhatsApp.');
  }

  // Un solo reintento y un plazo corto: el visitante está esperando.
  const cliente = new Anthropic({ maxRetries: 1, timeout: 45_000 });

  try {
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
      // Las instrucciones son siempre idénticas: se guardan en memoria y la
      // lectura de cada mensaje siguiente sale mucho más barata.
      system: [{ type: 'text', text: SISTEMA, cache_control: { type: 'ephemeral' } }],
      messages: mensajes.map((m) => ({ role: m.rol === 'visitante' ? ('user' as const) : ('assistant' as const), content: m.texto })),
    });

    const uso = respuesta.usage;
    console.info(
      `[agente] entrada ${uso.input_tokens} · de memoria ${uso.cache_read_input_tokens ?? 0} · a memoria ${uso.cache_creation_input_tokens ?? 0} · salida ${uso.output_tokens}`,
    );

    if (respuesta.stop_reason === 'refusal') return Response.json({ texto: SIN_RESPUESTA });

    const texto = respuesta.content
      .flatMap((bloque) => (bloque.type === 'text' ? [bloque.text] : []))
      .join('')
      .trim();
    return Response.json({ texto: texto || SIN_RESPUESTA });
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
