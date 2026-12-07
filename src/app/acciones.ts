'use server';

import { headers } from 'next/headers';
import { esquemaContacto } from '@/lib/agente/contacto';
import { type CampoConsulta, type EstadoConsulta, esquemaConsulta } from '@/lib/consulta';
import { SISTEMAS } from '@/content/productos';
import { capacidades, plataformas } from '@/content/sitio';
import { baseConfigurada, consultasRecientes, guardarConsulta, huellaDeIp } from '@/lib/consultas-db';

const MAXIMO_POR_CONEXION = 3; // consultas cada 10 minutos desde una misma conexión
const TIEMPO_MINIMO_MS = 3000; // una persona tarda más que esto en completar el formulario

// De qué página o botón vino la consulta. Solo se aceptan los nombres de
// nuestros servicios y plataformas, y el pedido de prueba gratis de cada
// plataforma: cualquier otra cosa se descarta.
const ASUNTOS = new Set([
  ...capacidades.lista.map((c) => c.nombre),
  ...plataformas.lista.map((p) => p.nombre),
  ...SISTEMAS.map((p) => `Prueba gratis · ${p.nombre}`),
]);

function texto(datos: FormData, campo: string) {
  const valor = datos.get(campo);
  return typeof valor === 'string' ? valor : '';
}

export async function enviarConsulta(
  _previo: EstadoConsulta,
  datos: FormData,
): Promise<EstadoConsulta> {
  const valores = {
    nombre: texto(datos, 'nombre'),
    empresa: texto(datos, 'empresa'),
    telefono: texto(datos, 'telefono'),
    email: texto(datos, 'email'),
    mensaje: texto(datos, 'mensaje'),
  };

  // Dos trampas para robots: un campo oculto que una persona nunca completa, y
  // un envío demasiado rápido. Se les responde "ok" para no darles pistas de
  // que fueron detectados, pero no se guarda nada.
  if (texto(datos, 'sitio_web') !== '') return { estado: 'ok' };
  const inicio = Number(texto(datos, 'inicio'));
  if (inicio > 0 && Date.now() - inicio < TIEMPO_MINIMO_MS) return { estado: 'ok' };

  const asunto = texto(datos, 'asunto');
  const resultado = esquemaConsulta.safeParse(valores);
  if (!resultado.success) {
    const errores: Partial<Record<CampoConsulta, string>> = {};
    for (const problema of resultado.error.issues) {
      const campo = problema.path[0] as CampoConsulta | undefined;
      if (campo && !errores[campo]) errores[campo] = problema.message;
    }
    return { estado: 'error', mensaje: 'Revisá los datos marcados.', errores, valores };
  }

  // La IP no se guarda: se guarda un resumen irreversible (huellaDeIp).
  const ipHash = huellaDeIp((await headers()).get('x-forwarded-for')?.split(',')[0]?.trim());

  const consulta = {
    nombre: resultado.data.nombre,
    empresa: resultado.data.empresa || null,
    telefono: resultado.data.telefono || null,
    email: resultado.data.email || null,
    // El asunto va adelante del mensaje: así no hace falta tocar la base.
    mensaje: (ASUNTOS.has(asunto) ? `[${asunto}] ${resultado.data.mensaje}` : resultado.data.mensaje).slice(0, 2000),
    ipHash,
  };

  if (!baseConfigurada()) {
    // En la computadora, sin Supabase todavía, se simula el envío para poder
    // probar la pantalla. En producción nunca se finge que se recibió.
    if (process.env.NODE_ENV === 'development') {
      console.info('[consulta simulada: falta configurar Supabase]', consulta);
      return { estado: 'ok' };
    }
    return {
      estado: 'error',
      mensaje: 'No pudimos recibir tu consulta. Escribinos por mail y te respondemos enseguida.',
      valores,
    };
  }

  if (ipHash && (await consultasRecientes(ipHash)) >= MAXIMO_POR_CONEXION) {
    return {
      estado: 'error',
      mensaje: 'Recibimos varias consultas seguidas desde tu conexión. Escribinos por mail.',
      valores,
    };
  }

  try {
    await guardarConsulta(consulta);
  } catch (e) {
    console.error(e);
    return {
      estado: 'error',
      mensaje: 'No pudimos guardar tu consulta. Probá de nuevo o escribinos por mail.',
      valores,
    };
  }

  return { estado: 'ok' };
}

// ── El chat con el asesor ───────────────────────────────────────────────────

const TIEMPO_MINIMO_CHAT_MS = 1500; // dos campos se completan rápido, pero no tanto

export type InicioDeChat =
  | { ok: true }
  | { ok: false; errores: { nombre?: string; telefono?: string } };

/**
 * El visitante dejó su nombre y su teléfono para empezar a hablar con el
 * asesor de la web. El contacto se guarda en el momento, en la misma lista de
 * consultas del formulario: aunque cierre la pestaña sin escribir nada más,
 * el equipo ya sabe a quién llamar.
 *
 * Si no se puede guardar (la base no responde, o la conexión ya mandó muchas),
 * la conversación empieza igual: no se le cierra la puerta a un interesado por
 * un problema nuestro. Queda anotado en los registros del servidor.
 */
export async function iniciarChat(datos: { nombre: string; telefono: string; sitio_web: string; inicio: number }): Promise<InicioDeChat> {
  const leido = esquemaContacto.safeParse({ nombre: datos?.nombre, telefono: datos?.telefono });
  if (!leido.success) {
    const errores: { nombre?: string; telefono?: string } = {};
    for (const problema of leido.error.issues) {
      const campo = problema.path[0];
      if ((campo === 'nombre' || campo === 'telefono') && !errores[campo]) errores[campo] = problema.message;
    }
    return { ok: false, errores };
  }

  // Las mismas dos trampas para robots del formulario: no se les avisa.
  if (typeof datos.sitio_web !== 'string' || datos.sitio_web !== '') return { ok: true };
  const inicio = Number(datos.inicio);
  if (inicio > 0 && Date.now() - inicio < TIEMPO_MINIMO_CHAT_MS) return { ok: true };

  const ipHash = huellaDeIp((await headers()).get('x-forwarded-for')?.split(',')[0]?.trim());
  const consulta = {
    nombre: leido.data.nombre,
    empresa: null,
    telefono: leido.data.telefono,
    email: null,
    mensaje: '[Chat] Empezó una conversación con el asesor de la web.',
    ipHash,
  };

  if (!baseConfigurada()) {
    if (process.env.NODE_ENV === 'development') console.info('[contacto de chat simulado: falta configurar Supabase]', consulta);
    else console.error('[chat] no se guardó el contacto: la base no está configurada');
    return { ok: true };
  }

  try {
    if (ipHash && (await consultasRecientes(ipHash)) >= MAXIMO_POR_CONEXION) return { ok: true };
    await guardarConsulta(consulta);
  } catch (e) {
    console.error('[chat] no se guardó el contacto', e);
  }
  return { ok: true };
}
