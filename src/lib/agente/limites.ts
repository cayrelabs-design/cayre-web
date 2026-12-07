/**
 * Los topes del chat con el agente. Los usan la ventana (para avisar antes) y
 * el servidor (que es el que manda: lo que valida la ventana se puede saltear).
 *
 * Existen porque cada respuesta del agente le cuesta plata a Valtus y la
 * dirección es pública: sin topes, alguien podría hacerlo hablar sin fin.
 */

/** Largo máximo de un mensaje del visitante. */
export const MAX_CARACTERES = 600;

/** Cuántos mensajes puede mandar el visitante en una conversación. */
export const MAX_TURNOS = 12;

/** Largo máximo de una respuesta del agente cuando vuelve como historial. */
export const MAX_CARACTERES_AGENTE = 1500;

/** Mensajes por conexión cada diez minutos. */
export const MAX_POR_CONEXION = 15;

/** Mensajes por hora entre todas las conexiones, por servidor. */
export const MAX_POR_HORA = 400;

/**
 * Cuántos contactos y pedidos de reunión se guardan desde una misma conexión
 * cada diez minutos (cuenta junto con el formulario de contacto). Pasado ese
 * número, el asesor deriva al WhatsApp en vez de anotar.
 */
export const MAX_REUNIONES_POR_CONEXION = 4;
