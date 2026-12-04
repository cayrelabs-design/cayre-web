# Valtus — web pública y back office

Un solo proyecto: una carpeta, un repositorio, un proyecto de Vercel y una base
de Supabase.

- **La web pública** (`/`, `/capacidades/…`, `/sistemas/…`, las legales): la
  vidriera. Secciones oscuras y claras alternadas, estática, sin sesiones.
- **El back office** (`/interno`): la herramienta de los socios — consultas que
  llegan de la web, agenda de reuniones y proyectos con tareas. Clara, con
  inicio de sesión.

Antes de escribir código de Next: esta versión tiene cambios respecto de lo
habitual. Leer la guía que corresponda en `node_modules/next/dist/docs/`.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Textos de la web | `src/content/sitio.ts` (portada, capacidades, proyectos, método), `productos.ts` (las plataformas), `legal.ts`, `landing.ts` (contacto y empresas autorizadas) |
| El muro de la portada | `src/components/MuroDeSoluciones.tsx` |
| El mapa (solo en un ejemplo de "A medida" y en el 404) | `src/lib/mapa.ts` y `src/components/MapaOperacion.tsx` |
| Secciones de la web | `src/components/` |
| Pantallas del back office | `src/app/interno/` |
| Piezas y lógica del back office | `src/interno/` |
| El portero del back office | `src/proxy.ts` (solo corre en `/interno`) |
| Base de datos: tablas y reglas | `supabase/migrations/` |
| Pruebas de acceso | `supabase/tests/` |
| Logos de otras empresas | originales en `originales/logos/`, se procesan con `scripts/preparar-logos.mjs` |
| Cómo publicar | `docs/PUESTA-EN-MARCHA.md` |
| El chat con nuestro agente de IA (cómo se enciende, qué lo protege) | `docs/AGENTE.md` |

## Reglas de la web pública

0. **Qué tiene que quedar del sitio** (decisión del dueño, 2/12/2026; reemplaza
   a la del 12/11): Valtus es una consultora en tecnología de operaciones.
   Estudia cómo opera una empresa y diseña, construye e implementa la
   tecnología que la hace rendir. Es un sitio COMERCIAL, con estilo de agencia
   digital: letra enorme, pocas palabras, movimiento y textos que venden.
   Por ahora le habla a Argentina. Tiene que quedar a la vista
   que también hace e-commerce, marketing digital y CRM con inteligencia
   artificial: son tres de las seis capacidades y se nombran en la portada.
   Las plataformas propias (Valtus360, ValtusCRM, ValtusPOS) son la base sobre
   la que se construye, no el titular.
1. **Regla de honestidad:** no se publica antigüedad, cantidad de clientes,
   testimonios, porcentajes ni estadísticas. El dueño la ratificó el
   12/11/2026: el tamaño se cuenta con el alcance de los proyectos, sin cifras.
2. **De Valtus360 se lista solo lo que anda hoy** (ver el encabezado de
   `src/content/productos.ts`).
3. **Empresas con nombre y logo: solo las autorizadas** (lista en
   `src/content/landing.ts`). No se agrega ninguna sin permiso del dueño, y
   ninguna aparece como cliente antes de firmar.
4. **No se muestran caras ni nombres del equipo.**
5. **Una sola oferta:** la primera reunión, sin cargo ("Quiero una reunión",
   "¿Hablamos?"). Todos los botones llevan al mismo formulario. No sumar
   botones que compitan.
9. **Cada sistema tiene su página** (`/sistemas/valtus360`, `/sistemas/crm`,
   `/sistemas/pos`; decisión del dueño, 12/11/2026). No tienen textos propios:
   salen de `src/content/productos.ts`. Cada capacidad también tiene la suya
   (`/capacidades/…`), con los textos de `src/content/sitio.ts`.
10. **Las tres páginas legales llevan primero el texto de la plataforma, sin
    tocar** (`/privacidad`, `/terminos`, `/eliminacion-de-datos`). Son las
    direcciones que Meta tiene cargadas para la aplicación de
    `app.valtus.com.ar` y las vuelve a visitar. Ese texto no se edita acá: sale
    de `originales/legales/` con `node scripts/preparar-legales.mjs`. Lo propio
    de esta web va debajo, en `src/content/legal.ts`. No cambiarles la
    dirección ni sacar el texto de la plataforma sin hablarlo con quien maneja
    esa aplicación.
7. **Es un sitio comercial: los proyectos van sin cartel de avance** ("en
   curso", "en diseño"; decisión del dueño, 2/12/2026, que repite la del
   12/11 para los sistemas). Se cuentan como soluciones, sin nombrar al
   cliente salvo autorización. Ningún ejemplo de un cliente puntual puede
   parecer el producto central de Valtus.
8. **La imagen de la portada es el muro de soluciones**
   (`src/components/MuroDeSoluciones.tsx`): varias pantallas de muestra a la
   vez, dibujadas en código, con datos inventados. Ninguna puede dominar ni
   llevar el nombre o los datos de un cliente. No se publican fotos generadas
   como si fueran la operación de un cliente.
11. **No se dice cómo se cobra ni se prometen resultados.** Cada proyecto tiene
    condiciones propias, escritas en su propuesta. Sin superlativos.
6. **Una animación nunca esconde información:** todo se ve igual sin
   JavaScript y con "menos movimiento" activado.

## Reglas del back office

1. **El back office no usa la clave secreta de la base.** Todo pedido viaja con
   la sesión del socio. La clave secreta existe en la aplicación solo para el
   formulario de la web (`src/lib/consultas-db.ts`), y una regla de ESLint
   impide importarlo desde el back office.
2. **El permiso vive en la base.** Toda tabla nueva lleva RLS encendido y sus
   políticas preguntan `public.es_socio()` (sesión + segundo factor + socio
   activo). Las pantallas no son una barrera.
3. **Toda página y toda acción empieza con `exigirSocio()`**
   (`src/interno/lib/sesion.ts`).
4. **Regla nueva, prueba nueva.** Cada cambio de permisos suma su caso a
   `supabase/tests/` y se lo ve fallar antes de darlo por bueno.
5. **Lo que escribió el visitante no se modifica.** El historial de una
   consulta solo se agrega.
6. **Nada se borra salvo las tareas.** Las consultas se descartan; los
   proyectos y las reuniones se cancelan.
7. **Los socios se dan de alta a mano por SQL**, nunca desde la aplicación.
8. **Fechas siempre por `src/interno/lib/formato.ts`** (hora de Argentina).

## Reglas para los dos

- Comentarios y textos en castellano, explicando el porqué en lenguaje llano.
- **Ninguna clave en ningún archivo del repositorio.** Viven en `.env.local`
  (que no se sube) y en Vercel.
- La web y el back office comparten la hoja de estilos (`globals.css`). Las
  secciones claras de la web cambian los colores con la clase `clara`. Los
  colores del back office valen adentro de la clase `interno`; sus clases
  propias llevan "i" adelante cuando chocan con las de la web (`ibtn`,
  `irotulo`).
