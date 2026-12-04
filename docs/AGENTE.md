# El chat con nuestro agente

Es la prueba del servicio de CRM + IA (decisión del dueño, 4/12/2026): en vez
de una prueba gratis, el visitante habla con el agente de inteligencia
artificial de Valtus en la propia web y ve cómo atiende.

## Qué es cada pieza

| Qué | Dónde |
|---|---|
| La ventana y el botón "Probá nuestro agente" | `src/components/ChatDelAgente.tsx` (se muestra desde `Flotantes.tsx`) |
| La puerta que habla con la inteligencia artificial | `src/app/api/agente/route.ts` |
| Qué sabe y cómo se comporta | `src/lib/agente/conocimiento.ts` |
| Los topes de uso | `src/lib/agente/limites.ts` y `freno.ts` |
| Si está encendido o no | `src/lib/agente/activo.ts` |
| La prueba de los controles | `scripts/probar-agente.mjs` |

Lo que sabe el agente sale de los mismos textos de la web (`sitio.ts` y
`productos.ts`): no hay un segundo lugar donde mantenerlos. Las reglas son las
de la web: sin precios, sin nombrar a la competencia, sin cifras ni promesas,
sin nombres del equipo.

## Cómo se enciende

Sin clave, el chat no existe: no hay botón, la página de CRM + IA no invita a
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

## Qué se guarda

Nada de lo que escribe el visitante. La conversación vive en su pestaña y se
pierde al cerrarla. El servidor solo anota cuántas unidades de texto consumió
cada respuesta (en los registros de Vercel, buscar `[agente]`), para medir el
costo real.

Lo que escribe el visitante viaja a Anthropic, el proveedor de la inteligencia
artificial, para generar la respuesta. La ventana lo avisa ("Te atiende una
inteligencia artificial. No compartas datos sensibles").

## El modelo

`claude-opus-5-5`, con esfuerzo bajo. Está en una sola línea de
`src/app/api/agente/route.ts`. Cambiarlo por uno más barato es una decisión de
costo contra calidad que le corresponde al dueño.

## Probarlo en la computadora

- Sin gastar: `AGENTE_SIMULADO=1` en `.env.local`. El agente contesta un texto
  fijo. Sirve para la ventana y los controles. Nunca se activa en el sitio
  publicado.
- De verdad: cargar `ANTHROPIC_API_KEY` en `.env.local` (cada uno la suya, a
  mano). Con clave, el ensayo se ignora.
