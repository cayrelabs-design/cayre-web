// Los datos de contacto y la lista de empresas que se pueden nombrar.
//
// Los textos del sitio viven en src/content/sitio.ts. Acá quedó lo que usan
// varias partes a la vez (la web, las páginas legales y el formulario).
//
// Reglas de esta web, acordadas entre los socios:
//
//  · Las empresas se nombran y se muestran con su logo CON AUTORIZACIÓN. Son
//    seis: Porcenot, Bodysculpt, Ibérico, Shato, Tussy y Grupo Marquez.
//    No se agrega ninguna empresa más sin pedir permiso.
//  · Grupo Marquez estuvo fuera de la lista entre el 12/11 y el 2/12/2026,
//    mientras la propuesta estaba presentada y sin cerrar. El dueño pidió
//    volver a sumarlo el 2/12/2026. La regla sigue valiendo para la próxima:
//    una empresa no aparece como cliente antes de que el acuerdo esté cerrado.
//  · No se muestran caras ni nombres del equipo.
//  · NO se publica: antigüedad de Valtus, cantidad de clientes, testimonios,
//    porcentajes de mejora ni estadísticas. (Regla de honestidad.)

// ── WhatsApp ────────────────────────────────────────────────────────────────
// Poné el número acá y WhatsApp aparece solo donde corresponde. Mientras sea
// null no se muestra en ningún lado, y el único camino es el formulario.
//
// Formato internacional, sin "+" ni espacios ni guiones: 5491122334455.
const whatsappNumero: string | null = null;
// Cómo se lee en pantalla. Si queda null se muestra el número tal cual.
const whatsappComoSeLee: string | null = null;

export const contacto = {
  email: 'hola@valtus.com.ar',
  whatsappVisible: whatsappNumero ? (whatsappComoSeLee ?? whatsappNumero) : null,
  whatsappLink: whatsappNumero
    ? `https://wa.me/${whatsappNumero}?text=${encodeURIComponent('Hola, vi la web de Valtus y quiero hacer una consulta.')}`
    : null,
  ubicacion: 'Buenos Aires, Argentina',
};

// Las empresas autorizadas, en el orden de la franja de logos.
export const clientes = ['Porcenot', 'Bodysculpt', 'Ibérico Mayorista', 'Shato', 'Tussy', 'Grupo Marquez'];
