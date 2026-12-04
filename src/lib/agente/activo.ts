import 'server-only';

/**
 * ¿Está encendido el chat con el agente?
 *
 * Lo enciende la clave de la inteligencia artificial (ANTHROPIC_API_KEY), que
 * vive en Vercel y en `.env.local`, nunca en el repositorio. Sin clave no hay
 * botón, no hay ventana y la página de CRM + IA no invita a probarlo: la web
 * no promete algo que no puede cumplir.
 *
 * Las páginas son estáticas, así que esto se lee al armar el sitio: después
 * de cargar la clave en Vercel hay que volver a publicar.
 */
export const agenteActivo = () => Boolean(process.env.ANTHROPIC_API_KEY) || agenteSimulado();

/**
 * Modo de ensayo, solo en la computadora de desarrollo (AGENTE_SIMULADO=1):
 * el agente contesta un texto fijo, sin gastar ni necesitar la clave. Sirve
 * para probar la ventana y los topes. En el sitio publicado nunca se activa.
 */
export const agenteSimulado = () => process.env.NODE_ENV !== 'production' && process.env.AGENTE_SIMULADO === '1';
