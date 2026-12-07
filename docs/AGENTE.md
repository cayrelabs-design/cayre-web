# El chat con nuestro asesor

Es un agente de inteligencia artificial que atiende la web como un ejecutivo
comercial de Valtus (decisión del dueño, 7/12/2026): pide el nombre y un
teléfono antes de empezar, explica todo lo que hacemos y busca dejarle pedida
al visitante una reunión con una persona del equipo.

Es también la prueba del servicio de CRM + IA (decisión del 4/12/2026): el
visitante ve cómo atiende un agente como el que armamos para los clientes.

## Dónde aparece

- **En la portada**, a la vista, en la sección "Asesor en vivo" (ocupa el
  lugar que tenía "Soluciones a medida").
- **En el resto del sitio**, con el botón flotante "Hablá con un asesor", que
  abre una ventana. En la portada ese botón lleva a la sección: hay una sola
  conversación, no dos.

## Qué es cada pieza

| Qué | Dónde |
|---|---|
| La conversación (presentación, mensajes, aviso de reunión pedida) | `src/components/Conversacion.tsx` |
| La sección de la portada | `src/components/Asesor.tsx` (textos en `sitio.ts`, `asesor`) |
| El botón flotante y su ventana | `src/components/ChatDelAgente.tsx` (se muestra desde `Flotantes.tsx`) |
| El guardado del contacto al empezar | `iniciarChat`, en `src/app/acciones.ts` |
| La puerta que habla con la inteligencia artificial y anota la reunión | `src/app/api/agente/route.ts` |
| Qué sabe y cómo se comporta | `src/lib/agente/conocimiento.ts` |
| Qué nombre y qué teléfono se aceptan | `src/lib/agente/contacto.ts` |
| Los topes de uso | `src/lib/agente/limites.ts` y `freno.ts` |
| Si está encendido o no | `src/lib/agente/activo.ts` |
| La prueba de los controles | `scripts/probar-agente.mjs` |

Lo que sabe el asesor sale de los mismos textos de la web (`sitio.ts` y
`productos.ts`): no hay un segundo lugar donde mantenerlos. Las reglas son las
de la web: sin precios de servicios, sin nombrar a la competencia, sin cifras
ni promesas, sin nombres del equipo. De las plataformas solo dice los planes y
precios que figuren en esos textos.

## Lo único que puede hacer además de conversar

Anotar un pedido de reunión. Cuando el visitante acepta y dice qué día y
horario prefiere, el asesor usa la herramienta `anotar_reunion` y el servidor
guarda el pedido en la lista de consultas (la que el equipo mira en
`/interno`), con un resumen corto para el ejecutivo.

- **No agenda ni confirma un horario.** Deja el pedido; una persona llama para
  confirmarlo. Las instrucciones se lo dicen y el cartel verde de la ventana
  también ("Reunión pedida. Un ejecutivo te va a contactar…").
- **El cartel verde no lo decide la inteligencia artificial**: aparece solo
  cuando el servidor guardó el pedido de verdad. Si no se pudo guardar, el
  asesor recibe la orden de no decir que quedó anotado y de mandar al
  visitante al WhatsApp.
- Una reunión por conversación, y hasta 4 guardados cada diez minutos por
  conexión (cuenta junto con el formulario de contacto).

## Cómo se enciende

Sin clave, el chat no existe: no hay botón, la sección de la portada muestra
WhatsApp y el formulario en su lugar, la página de CRM + IA no invita a
probarlo y la puerta responde "no disponible".

1. En la consola de la inteligencia artificial (console.anthropic.com), crear
   un espacio de trabajo solo para este chat, **ponerle un límite de gasto
   mensual** y crear una clave adentro de ese espacio.
2. En Vercel → proyecto de la web → Settings → Environment Variables, cargar
   `ANTHROPIC_API_KEY` con esa clave, para Production. La clave no se pega en
   ningún chat ni se escribe en ningún archivo del repositorio.
3. Volver a publicar (Redeploy). Las páginas son estáticas y leen si hay clave
   en el momento de armarse.

Para apagarlo: borrar la variable y volver a publicar.

## Qué lo protege

La dirección es pública y cada respuesta cuesta plata. Antes de llamar a la
inteligencia artificial, cada pedido pasa estos controles:

- Tiene que venir de nuestra propia web.
- Hasta 15 mensajes cada diez minutos por conexión, y 400 por hora en total.
- Tiene que traer el nombre y el teléfono de la presentación. El nombre solo
  acepta letras: viaja a la inteligencia artificial para que salude, y no
  puede llevar una orden escondida.
- Mensajes de hasta 600 caracteres.
- Hasta 12 mensajes del visitante por conversación.
- Cada respuesta tiene un tope de largo.

Se comprueban con el sitio corriendo en la computadora:

```
node scripts/probar-agente.mjs
```

Tiene que terminar en `Resultado: PASS`.

**La proporción del riesgo.** El freno por conexión vive en la memoria del
servidor y Vercel usa varios servidores: frena al que insiste, no a un ataque
organizado desde muchas conexiones. El techo de verdad es el límite de gasto
mensual del paso 1: lo peor que puede pasar es que el chat consuma ese monto y
quede apagado hasta el mes siguiente. Por eso el paso 1 no es opcional.

Lo peor que puede hacer alguien que engañe al asesor es anotar pedidos de
reunión falsos: hasta 4 cada diez minutos por conexión, que el equipo ve y
descarta. No puede leer nada de la base ni de otros visitantes: la herramienta
solo escribe.

## Qué se guarda

- **El contacto**: nombre y teléfono, al tocar "Empezar la conversación".
- **El pedido de reunión**, si lo hay: cuándo prefiere, qué le interesa y un
  resumen de dos o tres oraciones que escribe el asesor.
- **Nada más.** Los mensajes del visitante no se guardan ni se registran: la
  conversación vive en su pestaña y se pierde al cerrarla. El servidor anota
  cuántas unidades de texto consumió cada respuesta (en los registros de
  Vercel, buscar `[agente]`), para medir el costo real.

Lo que escribe el visitante, y su nombre, viajan a Anthropic, el proveedor de
la inteligencia artificial, para generar la respuesta. El teléfono no viaja:
lo usa solo nuestro servidor. La ventana lo avisa ("Te atiende una inteligencia
artificial. No compartas datos sensibles").

**Pendiente legal:** el chat ahora guarda datos personales (nombre y
teléfono). Hay que sumarlo a la política de privacidad cuando se rehagan los
textos legales de la web.

## El modelo

`claude-opus-5-5`, con esfuerzo bajo. Está en una sola línea de
`src/app/api/agente/route.ts`. Cambiarlo por uno más barato es una decisión de
costo contra calidad que le corresponde al dueño.

## Probarlo en la computadora

- Sin gastar: `AGENTE_SIMULADO=1` en `.env.local`. El asesor contesta un texto
  fijo; si el mensaje dice "reunión", ensaya el pedido de reunión (sin base,
  lo muestra en la consola del servidor). Sirve para la ventana y los
  controles. Nunca se activa en el sitio publicado.
- De verdad: cargar `ANTHROPIC_API_KEY` en `.env.local` (cada uno la suya, a
  mano). Con clave, el ensayo se ignora. **La conversación real y el pedido de
  reunión con inteligencia artificial solo se prueban así.**
