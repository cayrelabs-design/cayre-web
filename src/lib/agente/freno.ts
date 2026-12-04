import 'server-only';
import { MAX_POR_CONEXION, MAX_POR_HORA } from './limites';

/**
 * El freno de uso: cuántos mensajes se aceptan por conexión y en total.
 *
 * Lleva la cuenta en la memoria del servidor. Vercel puede tener varios
 * servidores a la vez y los apaga cuando no hay visitas, así que esta cuenta
 * no es exacta: frena al que insiste desde una misma conexión, no a un ataque
 * organizado. El techo de verdad es el límite de gasto mensual que se pone en
 * la cuenta de la inteligencia artificial (ver docs/AGENTE.md).
 */
const DIEZ_MINUTOS = 10 * 60 * 1000;
const UNA_HORA = 60 * 60 * 1000;

const porConexion = new Map<string, number[]>();
let todos: number[] = [];

export function dejaPasar(conexion: string, ahora = Date.now()): boolean {
  todos = todos.filter((t) => ahora - t < UNA_HORA);
  if (todos.length >= MAX_POR_HORA) return false;

  const suyos = (porConexion.get(conexion) ?? []).filter((t) => ahora - t < DIEZ_MINUTOS);
  if (suyos.length >= MAX_POR_CONEXION) {
    porConexion.set(conexion, suyos);
    return false;
  }

  suyos.push(ahora);
  porConexion.set(conexion, suyos);
  todos.push(ahora);

  // Limpieza: sin esto la lista crecería con cada visitante nuevo.
  if (porConexion.size > 5000) {
    for (const [clave, tiempos] of porConexion) {
      if (tiempos.every((t) => ahora - t >= DIEZ_MINUTOS)) porConexion.delete(clave);
    }
  }
  return true;
}
