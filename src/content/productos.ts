import type { ClaveDePantalla } from '@/components/MuroDeSoluciones';
import type { Tramo } from '@/components/Recorrido';

/**
 * Las líneas de Valtus.
 *
 * Cuatro plataformas (Valtus360, ValtusCRM, ValtusPOS y Valpaq), que el
 * cliente usa por su cuenta: se registra, la prueba 7 días gratis y sigue con
 * una suscripción mensual (decisión de Leo, 7/12/2026). Y dos fichas viejas de
 * servicios (Corp y MKT) que ya no muestra ninguna página: los servicios
 * viven en src/content/sitio.ts.
 *
 * Lo que sigue es la nota original, de cuando eran tres sistemas y dos servicios. El límite entre ellos es el tamaño y la forma
 * del negocio, no la lista de funciones:
 *
 *   Valtus360   empresa mediana con depósito, varios canales y mucho movimiento
 *   ValtusPOS   el mismo circuito, en chico, para el comercio de mostrador
 *   ValtusCRM   la parte comercial, con IA, sobre el sistema que ya tenés
 *   ValtusCorp  lo que tu negocio hace distinto y ningún catálogo contempla
 *   ValtusMKT   la agencia: que lo que construimos se llene de ventas
 *
 * ── Qué se publica (decisión del dueño, 4/12/2026) ──────────────────────────
 * Hasta el 4/12 `funciones` era solo lo que andaba ese día. Ese día Leo definió
 * el producto completo de Valtus360 y pidió publicarlo entero: "lo que no
 * tengamos lo desarrollamos", y la obra se arranca cuando haya un cliente
 * interesado. Así que `funciones` describe el PRODUCTO, no el estado de la obra.
 *
 * Qué está construido y qué no, función por función, está en
 * ValtusERP/reports/Valtus360_producto_2026-12.md. Antes de una demostración,
 * mirar ahí qué se puede mostrar funcionando.
 *
 * Sigue afuera del producto, a propósito: contabilidad formal, sueldos y
 * producción compleja. Y todavía no se promete: WooCommerce, funcionamiento
 * sin señal, transportistas, ni app en Google Play o App Store.
 */

/**
 * En qué punto está cada línea DE VERDAD. Es un dato interno: desde el
 * 12/11/2026 el sitio no lo muestra (decisión del dueño: se sale a
 * comercializar cuando todo esté funcionando y probado, así que las cinco se
 * presentan iguales).
 *
 * Se conserva acá para que quede escrito qué está construido y qué no. Antes
 * de salir a vender, las cinco tendrían que decir 'disponible'.
 *
 * `piloto` es "funciona en una operación real, pero todavía no se entrega
 * llave en mano".
 */
export type Estado = 'disponible' | 'piloto' | 'proximamente';

/**
 * Un sistema se contrata y se usa; un servicio lo hacemos nosotros. La ficha se
 * arma distinto: el sistema muestra funciones, el servicio muestra entregables.
 */
export type Linea = 'sistema' | 'servicio';

/**
 * Un plan de una plataforma.
 *
 * ⚠️ Los precios son una PROPUESTA hasta que Leo los confirme (ver
 * PRECIOS_CONFIRMADOS, más abajo). Salen del informe
 * ValtusERP/reports/ValtusPlataformas_planes_y_reglas_2026-12.md.
 */
export type Plan = {
  nombre: string;
  /** Para quién es, en una línea. */
  para: string;
  /** Pesos por mes. */
  precio: number;
  /** Lo que separa a este plan de los otros dos. */
  limite: string;
  destacado?: boolean;
};

/**
 * El recorrido guiado de una plataforma: sus pantallas, de a una.
 *
 * Valtus360 y ValtusCRM ya tienen su recorrido escrito en el servicio que se
 * apoya en ellas (src/content/sitio.ts): acá solo se elige qué tramos mostrar,
 * por el nombre de su pantalla, para no tener el mismo texto en dos lugares.
 * ValtusPOS y Valpaq traen su lista propia.
 */
export type Guiado = { titulo: string } & ({ de: string; pantallas: ClaveDePantalla[] } | { lista: Tramo[] });

export type Producto = {
  slug: string;
  nombre: string;
  rubro: string;
  quien: string;
  resumen: string;
  titular: string;
  bajada: string;
  linea: Linea;
  estado: Estado;
  /** Color propio de la línea. Se usa en dosis chicas: los colores de la marca son los azules del logo. */
  acento: string;
  funciones: string[];
  incluye: string[];
  preguntas: { p: string; r: string }[];
  /**
   * Cómo se usa, en cuatro pasos. Hoy no lo muestra ninguna página (la de cada
   * plataforma muestra el recorrido guiado); queda como resumen del circuito.
   *
   * ⚠️ Cada paso tiene que salir de un renglón de `funciones`: es la misma
   * lista contada en orden, no un lugar para prometer algo nuevo.
   */
  recorrido?: { titulo: string; texto: string }[];
  /** Solo plataformas: el recorrido guiado, con pantallas. */
  guiado?: Guiado;
  /** Solo plataformas: los planes. Ver PRECIOS_CONFIRMADOS. */
  planes?: Plan[];
  /**
   * Solo plataformas: la dirección donde el cliente se registra solo.
   * Mientras sea null, "Probá gratis" lleva al formulario del final de la
   * página (queda el pedido y le enviamos el acceso). Cuando la plataforma
   * tenga su registro andando de punta a punta, se pone acá y el botón va
   * directo.
   */
  registro?: string | null;
  /**
   * Solo plataformas: la dirección de la empresa de ejemplo, para entrar a
   * mirar sin registrarse. Mientras sea null, el segundo botón lleva al
   * recorrido guiado de la misma página.
   */
  demo?: string | null;
  /** Solo plataformas: el servicio (slug) donde la armamos nosotros, si lo hay. */
  servicio?: string;
};

/**
 * ¿Leo confirmó los precios de los planes?
 *
 * Mientras sea `false`, los planes se ven SOLO al trabajar en la computadora
 * (con un cartel que lo dice) y no salen en el sitio publicado ni los conoce
 * el asesor del chat. Regla de la casa: ningún número va a la web sin la
 * confirmación del dueño. Al confirmarlos: corregir los números de cada
 * `planes` y pasar esto a `true`.
 *
 * Quedan por decidir junto con los números: si el precio va final con IVA,
 * si se pide tarjeta al registrarse, si Valpaq cobra abono o por envío, si
 * ValtusCRM va en pesos o en dólares, y cada cuánto se ajusta.
 */
export const PRECIOS_CONFIRMADOS = false;

/**
 * La prueba gratis: igual en las cuatro plataformas (Leo, 7/12/2026).
 * Registro, 7 días gratis, videollamada de inducción y, el día 8, la
 * suscripción mensual.
 */
export const PRUEBA = {
  boton: 'Probá gratis 7 días',
  // El cierre de la página de cada plataforma: el formulario para empezar.
  cierre: {
    texto:
      'Dejanos tus datos y te enviamos el acceso. Son 7 días con la plataforma completa, y una videollamada de inducción para dejarla configurada para tu negocio.',
    pasos: [
      'Te enviamos el acceso en menos de 4 horas hábiles.',
      'Coordinamos la videollamada de inducción.',
      'La usás 7 días gratis. El día 8 empieza la suscripción del plan que elijas.',
    ],
    campo: 'Contanos de tu negocio',
    ayuda: 'Rubro, cuántos locales o cuánta gente la va a usar, qué usás hoy.',
    enviar: 'Empezar mi prueba gratis',
    recibido: 'Recibimos tu pedido de prueba.',
    recibidoTexto: 'Te enviamos el acceso en menos de 4 horas hábiles.',
  },
  linea: '7 días gratis · Videollamada de inducción · Suscripción mensual',
  pasos: [
    { titulo: 'Te registrás', texto: 'Dejás tus datos y recibís el acceso a tu cuenta.' },
    {
      titulo: 'Hacemos la inducción',
      texto: 'Una videollamada con nuestro equipo para dejar la plataforma configurada para tu negocio.',
    },
    { titulo: 'La usás 7 días gratis', texto: 'La plataforma completa, con tus propios datos y sin pagar.' },
    {
      titulo: 'Seguís con tu plan',
      texto: 'El día 8 empieza la suscripción mensual. Si no querés seguir, te das de baja antes y no pagás nada.',
    },
  ],
  preguntas: [
    {
      p: '¿Cómo es la prueba gratis?',
      r: 'Son 7 días con la plataforma completa y con tus propios datos. Te registrás, coordinamos una videollamada de inducción y empezás a usarla.',
    },
    {
      p: '¿Qué pasa cuando termina la prueba?',
      r: 'El día 8 empieza la suscripción mensual del plan que elijas. Si no querés seguir, te das de baja antes y no pagás nada.',
    },
    {
      p: '¿Qué es la videollamada de inducción?',
      r: 'Una reunión por videollamada con alguien de nuestro equipo, apenas te registrás. Te mostramos la plataforma y te ayudamos a dejarla configurada para tu negocio.',
    },
    {
      p: '¿Cómo me doy de baja?',
      r: 'Cuando quieras, desde la propia plataforma. Y antes de irte podés exportar tus datos.',
    },
    {
      p: '¿Y si prefiero que lo armen ustedes?',
      r: 'También lo hacemos: nuestro equipo la configura, carga tus datos y capacita a tu gente. Es un servicio aparte. Contanos qué necesitás y te decimos cómo sería.',
    },
  ],
};

export const PRODUCTOS: Producto[] = [
  // El sistema construido (antes se llamaba CayreWMS), presentado como el
  // producto completo. Ver arriba qué se publica y dónde está el estado real.
  {
    slug: 'valtus360',
    nombre: 'Valtus360',
    rubro: 'Gestión integral',
    quien: 'Para la empresa con depósito, varios canales de venta y mucho movimiento',
    resumen: 'Ventas, stock, compras, facturación y tesorería sobre una sola base.',
    titular: 'Toda la empresa mirando el mismo stock.',
    bajada:
      'Sabé dónde está cada producto, quién lo movió y en qué paso está cada pedido. Lo que se vende en el local no se vuelve a vender online, la factura sale del mismo pedido y la caja cierra el mismo día.',
    linea: 'sistema',
    estado: 'disponible',
    acento: '#22C3D6',
    funciones: [
      'Ubicaciones: cada producto con su lugar exacto en el estante',
      'Preparación guiada: el sistema dice qué tomar y de dónde, en orden de recorrido',
      'App Android con lector de código de barras, sin teclear',
      'Varios depósitos, con transferencias entre ellos',
      'Pedidos de tu tienda online que entran solos, con reserva de stock',
      'Punto de venta en cada local, con caja, turnos y arqueo',
      'Cambios y devoluciones escaneando el ticket',
      'Portal mayorista con cuenta corriente y atraso por tramo',
      'Tesorería: bancos, cajas, cheques y MercadoPago, con conciliación',
      'Conteos de inventario a ciegas y con doble control',
      'Permisos por rol, con autor y hora en cada movimiento',
      'Importación del catálogo desde una planilla',
      'Mercado Libre: pedidos, stock y precios al día',
      'Compras: órdenes, recepción y cuentas de proveedores',
      'Facturación por ARCA desde el pedido, y todo listo para tu contador',
      'Cobranzas con recordatorio automático por WhatsApp',
      'Inteligencia artificial: carga facturas, avisa lo raro y contesta preguntas',
      'Tablero del dueño en el celular',
    ],
    recorrido: [
      {
        titulo: 'Entra el pedido',
        texto: 'De la tienda online, del local o del mayorista, y reserva su stock.',
      },
      {
        titulo: 'Se prepara',
        texto: 'El sistema dice qué tomar y de dónde, con el lector de códigos.',
      },
      {
        titulo: 'Se cobra',
        texto: 'Por caja, cuenta corriente o banco, con autor y hora.',
      },
      {
        titulo: 'Se controla',
        texto: 'Arqueo de cada turno y conteos de inventario a ciegas.',
      },
    ],
    guiado: {
      titulo: 'Recorré Valtus360, área por área.',
      de: 'sistemas-de-gestion',
      pantallas: ['gestionCanales', 'gestionStock', 'gestionVentas', 'gestionFactura', 'gestionTesoreria', 'gestionAsistente'],
    },
    planes: [
      { nombre: 'Inicial', para: 'Para ordenar ventas, stock y facturación', precio: 149000, limite: 'Usuarios y módulos: a definir' },
      { nombre: 'Crecimiento', para: 'Para varios canales y varios depósitos', precio: 249000, limite: 'Usuarios y módulos: a definir', destacado: true },
      { nombre: 'Empresa', para: 'Para la operación completa', precio: 390000, limite: 'Usuarios y módulos: a definir' },
    ],
    registro: null,
    demo: null,
    servicio: 'sistemas-de-gestion',
    incluye: [
      'Videollamada de inducción para arrancar',
      'Cargás tu catálogo desde una planilla',
      'Guía de uso completa dentro del sistema, pantalla por pantalla',
      'Usuarios y roles: el operario no ve la plata, la cajera no ve el depósito',
      'Un usuario sin cargo para tu contador',
      'Tus datos se exportan cuando quieras',
    ],
    preguntas: [
      {
        p: 'Ya tengo tienda online, ¿para qué otro sistema?',
        r: 'Tu tienda sabe lo que vendiste online. No sabe lo que vendiste en el local ni al mayorista, ni en qué estante está cada producto. Valtus360 junta todo y mantiene un solo stock.',
      },
      {
        p: '¿Mis empleados lo van a poder usar?',
        r: 'El depósito trabaja con el celular y el lector de código de barras, y cada rol ve solo su parte. Adentro del sistema hay una guía de uso pantalla por pantalla.',
      },
      {
        p: '¿Funciona con varios depósitos o locales?',
        r: 'Sí: varios depósitos, transferencias entre ellos y la caja de cada local atada a su depósito.',
      },
      {
        p: '¿Mis datos están seguros?',
        r: 'Cada empresa está aislada de las demás, todo movimiento queda registrado con su autor y su hora, y tus datos se exportan cuando quieras.',
      },
    ],
  },

  {
    slug: 'crm',
    nombre: 'ValtusCRM',
    rubro: 'Comercial con IA',
    quien: 'Para el que atiende por WhatsApp, Instagram y Mercado Libre a la vez',
    resumen: 'Agentes de inteligencia artificial que atienden, venden y cobran en tus canales.',
    titular: 'Un agente de IA que atiende, vende y cobra por vos.',
    bajada:
      'Conectás tus canales, cargás tu catálogo y el agente atiende a toda hora: responde con tus precios y tu stock, arma el pedido, cobra con MercadoPago y le pasa a tu equipo lo que necesita una persona.',
    linea: 'sistema',
    estado: 'piloto',
    acento: '#4C9AFF',
    funciones: [
      'Una sola bandeja para WhatsApp, Instagram, Mercado Libre y el chat de tu web',
      'El agente responde con tu catálogo, tus precios y tu stock',
      'Arma el pedido, cobra con MercadoPago y confirma que el pago entró',
      'Califica al cliente en la conversación y el vendedor cierra ahí mismo',
      'Pasa la conversación a una persona con el contexto ya cargado',
      'Ficha única de cliente con todo el historial de todos los canales',
      'Embudo con dueño, fecha y próximo paso, sin planillas paralelas por vendedor',
      'Agenda turnos y entiende audios y fotos',
      'Banco de pruebas y registro de todo lo que hace el agente',
      'Campañas y plantillas, con el costo de Meta a la vista',
      'Devuelve cada venta a Meta y Google Analytics: la pauta aprende a quién mostrarse',
    ],
    recorrido: [
      {
        titulo: 'Llega la consulta',
        texto: 'Por WhatsApp, Instagram, Mercado Libre o el chat de tu web, a una sola bandeja.',
      },
      {
        titulo: 'La IA atiende',
        texto: 'Responde con el stock y el precio reales, y califica al cliente.',
      },
      {
        titulo: 'La venta se cobra',
        texto: 'Arma el pedido y cobra con MercadoPago en la misma conversación.',
      },
      {
        titulo: 'La pauta aprende',
        texto: 'La venta vuelve a Meta y a Google Analytics.',
      },
    ],
    guiado: {
      titulo: 'Recorré ValtusCRM, de la consulta a la venta cobrada.',
      de: 'crm-ia',
      pantallas: ['crmBandeja', 'crmAgente', 'crmVenta', 'crmFicha', 'crmPruebas', 'crmCampana'],
    },
    planes: [
      { nombre: 'Inicial', para: 'Para empezar a atender con IA', precio: 149000, limite: 'Conversaciones con IA por mes: a definir' },
      { nombre: 'Crecimiento', para: 'Para varios canales y un equipo de ventas', precio: 289000, limite: 'Conversaciones con IA por mes: a definir', destacado: true },
      { nombre: 'Empresa', para: 'Para mucho volumen y varias sucursales', precio: 490000, limite: 'Conversaciones con IA por mes: a definir' },
    ],
    registro: null,
    demo: null,
    servicio: 'crm-ia',
    incluye: [
      'Videollamada de inducción para arrancar',
      'El agente habla con la voz de tu marca',
      'Lo probás en un banco de pruebas antes de encenderlo',
      'Tu equipo toma la conversación cuando hace falta una persona',
      'WhatsApp por la conexión oficial de Meta',
      'Tus datos se exportan cuando quieras',
    ],
    preguntas: [
      {
        p: '¿En qué se diferencia de un chatbot?',
        r: 'Un chatbot responde preguntas frecuentes de una lista. Este conoce tu catálogo, tus precios y tu stock, arma el pedido y cobra. Cuando dice "lo tengo", lo tiene.',
      },
      {
        p: '¿Reemplaza a mis vendedores?',
        r: 'No. Les saca de encima la consulta repetida y les deja la conversación lista para cerrar, con el cliente ya calificado. Lo que necesita una persona le llega a una persona.',
      },
      {
        p: '¿Mi número de WhatsApp corre riesgo?',
        r: 'No. Se conecta por la conexión oficial de WhatsApp, la que Meta habilita para empresas, no por aplicaciones que imitan a un celular.',
      },
      {
        p: '¿Qué tiene que ver con la pauta publicitaria?',
        r: 'Cada venta que arrancó en un anuncio vuelve a Meta y a Google Analytics. Esas plataformas aprenden a quién mostrarle tu publicidad, y dejás de pagar por clics que no compran.',
      },
    ],
  },

  {
    slug: 'pos',
    nombre: 'ValtusPOS',
    rubro: 'Punto de venta',
    quien: 'Para el comercio que atiende mostrador, con uno o varios locales',
    resumen: 'Punto de venta, facturación, stock y caja para comercios.',
    titular: 'Vendé, facturá y cerrá la caja desde el mostrador.',
    bajada:
      'Punto de venta, stock y caja en el navegador: sin instalar nada y sin servidor. Cada venta descuenta el stock, emite la factura por ARCA y queda en la caja del turno.',
    linea: 'sistema',
    estado: 'proximamente',
    acento: '#16C784',
    funciones: [
      'Venta con lector de código de barras y balanza',
      'Factura electrónica por ARCA en cada venta',
      'Talle y color para indumentaria; peso para almacén',
      'Efectivo, tarjeta, QR y pagos combinados',
      'Caja por turnos y cierre con arqueo ciego',
      'Inventario con alertas de stock mínimo',
      'Varias sucursales, cada una con su stock',
      'Actualización masiva de precios, con vuelta atrás',
      'Promociones y etiquetas con código de barras',
      'Clientes con cuenta corriente y fiado',
      'Reportes de ventas, márgenes y productos sin movimiento',
      'Usuarios con permisos por rol',
      'Importación de productos desde una planilla',
      'Si el negocio crece, se pasa a Valtus360 con los datos puestos',
    ],
    recorrido: [
      {
        titulo: 'Se vende',
        texto: 'Con lector de código de barras y balanza, en el mostrador.',
      },
      {
        titulo: 'Se descuenta',
        texto: 'El inventario se actualiza solo y avisa cuando llega al mínimo.',
      },
      {
        titulo: 'Se cierra la caja',
        texto: 'Por turno, con arqueo ciego.',
      },
      {
        titulo: 'Se mira el negocio',
        texto: 'Ventas, márgenes y productos sin movimiento.',
      },
    ],
    guiado: {
      titulo: 'Recorré ValtusPOS, del mostrador al cierre.',
      lista: [
        {
          nombre: 'Cobrás y facturás en un solo paso',
          texto:
            'Escaneás, elegís cómo paga y cobrás. En ese mismo paso sale la factura por ARCA, se descuenta el stock y la venta queda en la caja del turno.',
          puntos: ['Lector de código de barras y balanza', 'Efectivo, tarjeta, QR y pagos combinados', 'Factura electrónica por ARCA al cobrar'],
          pantalla: 'posCobro',
        },
        {
          nombre: 'Talle y color, sin planillas',
          texto:
            'Cada producto con su grilla: sabés cuánto queda de cada talle y de cada color, en cada sucursal. Y si vendés por peso, el sistema lee la balanza.',
          puntos: ['Grilla de talle y color para indumentaria y calzado', 'Peso y balanza para almacén', 'Aviso cuando un producto llega al mínimo'],
          pantalla: 'posTalles',
        },
        {
          nombre: 'La caja cierra, y cierra bien',
          texto:
            'Cada cajero abre y cierra su turno. Al cerrar cuenta la plata sin ver cuánto espera el sistema, y la diferencia queda a la vista, con su nombre.',
          puntos: ['Caja por turno y por cajero', 'Arqueo ciego al cierre', 'Lo vendido por cada medio de pago'],
          pantalla: 'posArqueo',
        },
        {
          nombre: 'Cambiás los precios en un minuto',
          texto:
            'Cuando llega la lista nueva del proveedor, actualizás un rubro entero de una vez, ves el antes y el después y, si te equivocaste, lo deshacés.',
          puntos: ['Aumentos por rubro, en un solo paso', 'El antes y el después, antes de aplicar', 'Etiquetas con código de barras para imprimir'],
          pantalla: 'posPrecios',
        },
        {
          nombre: 'Sabés cómo te fue hoy',
          texto:
            'Las ventas del día, el ticket promedio y las horas en que más vendés, por sucursal. Y lo que tenés parado en el estante sin venderse.',
          puntos: ['Ventas por día, por hora y por sucursal', 'Margen por producto', 'Productos sin movimiento'],
          pantalla: 'posReporte',
        },
      ],
    },
    planes: [
      { nombre: 'Inicial', para: 'Para el local con un mostrador', precio: 24900, limite: '1 caja · 1 sucursal' },
      { nombre: 'Comercio', para: 'Para varias cajas o más de un local', precio: 44900, limite: 'Hasta 3 cajas y 3 sucursales', destacado: true },
      { nombre: 'Cadena', para: 'Para la cadena de locales', precio: 79900, limite: 'Hasta 10 cajas y 10 sucursales' },
    ],
    registro: null,
    demo: null,
    incluye: [
      'Videollamada de inducción para arrancar',
      'Sin límite de productos ni de ventas',
      'Cargás tus productos desde una planilla',
      'Actualizaciones y mejoras',
      'Soporte por WhatsApp',
      'Tus datos se exportan cuando quieras',
    ],
    preguntas: [
      {
        p: '¿Necesito instalar algo?',
        r: 'No. Funciona en el navegador, en la computadora del mostrador o en una tablet. El lector de código de barras se enchufa y anda.',
      },
      {
        p: '¿Factura por ARCA?',
        r: 'Sí. La factura electrónica sale en el mismo paso en que cobrás, sin cargar la venta en otro lado.',
      },
      {
        p: '¿Sirve para indumentaria?',
        r: 'Sí. Al registrarte elegís el rubro y el sistema acomoda las pantallas: grilla de talle y color para ropa, peso y balanza para almacén.',
      },
      {
        p: '¿En qué se diferencia de Valtus360?',
        r: 'ValtusPOS es para el comercio de mostrador. Valtus360 suma el depósito grande, el canal mayorista, las compras y la tesorería. Si tu negocio crece hasta necesitarlos, pasás con tus datos puestos.',
      },
    ],
  },

  // La plataforma de reparto. El producto completo es el del diseño de Valpaq;
  // qué está construido y qué no está en
  // ValtusERP/reports/ValtusPlataformas_inventario_2026-12.md.
  // ⚠️ Mercado Libre se nombra siempre con "la conexión la autoriza cada
  // vendedor": es un tercero y depende de que lo permita.
  {
    slug: 'valpaq',
    nombre: 'Valpaq',
    rubro: 'Última milla',
    quien: 'Para la mensajería y el operador logístico que reparte envíos de tiendas online y de Mercado Libre',
    resumen: 'Envíos, rutas, choferes y liquidaciones del reparto, en un solo lugar.',
    titular: 'Cada paquete, de la colecta a la puerta. Sin planillas.',
    bajada:
      'Los envíos entran solos desde Mercado Libre y las tiendas de tus clientes, se reparten por zona, el chofer registra cada entrega con foto y ubicación, y al final del día la liquidación ya está hecha.',
    linea: 'sistema',
    estado: 'piloto',
    acento: '#F5A524',
    funciones: [
      'Envíos Flex de Mercado Libre que entran solos',
      'Envíos de las tiendas online de tus clientes',
      'Carga desde una planilla o a mano, para lo que llega por otro lado',
      'Zonas y rutas: cada envío cae en su zona y se asigna a un chofer',
      'Hoja de ruta en el celular del chofer, en orden de recorrido',
      'Prueba de entrega con foto, ubicación y quién recibió',
      'Cobro contra entrega registrado en el momento',
      'Novedades con su motivo: ausente, dirección incorrecta, reprogramado',
      'Seguimiento para el destinatario, desde un enlace',
      'Un acceso para cada tienda: ve sus envíos y sus etiquetas',
      'Tarifas por zona, por cliente y por tipo de envío',
      'Liquidación de choferes y lo que hay que cobrarle a cada cliente',
      'Tablero del día: entregados, en camino y con novedad',
    ],
    recorrido: [
      { titulo: 'Entra el envío', texto: 'Desde Mercado Libre, una tienda online o una planilla.' },
      { titulo: 'Se arma la ruta', texto: 'Cada envío cae en su zona y se asigna a un chofer.' },
      { titulo: 'Se entrega', texto: 'Con foto, ubicación y quién recibió.' },
      { titulo: 'Se liquida', texto: 'Lo que cobra cada chofer y lo que paga cada cliente.' },
    ],
    guiado: {
      titulo: 'Recorré Valpaq, de la colecta a la liquidación.',
      lista: [
        {
          nombre: 'Los envíos entran solos',
          texto:
            'Conectás las cuentas de Mercado Libre y las tiendas online de tus clientes, y cada envío aparece con su dirección, su zona y su tarifa. Lo que llega por otro lado se sube desde una planilla.',
          puntos: ['Envíos Flex de Mercado Libre', 'Las tiendas online de tus clientes', 'Planilla o carga a mano para el resto'],
          pantalla: 'valpaqIngreso',
        },
        {
          nombre: 'Cada zona, con su ruta y su chofer',
          texto:
            'Los envíos se reparten por zona y se asignan a un chofer. Desde el tablero ves cuánto lleva entregado cada uno y qué quedó con novedad.',
          puntos: ['Zonas y tarifas cargadas una sola vez', 'Hoja de ruta en orden de recorrido', 'El avance de cada chofer, a la vista'],
          pantalla: 'valpaqRutas',
        },
        {
          nombre: 'El chofer entrega con su celular',
          texto:
            'Sin papeles ni equipos especiales: el chofer ve su hoja de ruta en su propio celular y registra cada entrega con foto, ubicación y quién recibió. Si cobra, queda anotado.',
          puntos: ['Prueba de entrega con foto y ubicación', 'Cobro contra entrega registrado', 'Novedades con su motivo'],
          pantalla: 'valpaqChofer',
        },
        {
          nombre: 'El destinatario sabe cuándo llega',
          texto:
            'Cada envío tiene su enlace de seguimiento: quien espera el paquete ve dónde está y en qué horario llega. Menos llamados para vos y para la tienda.',
          puntos: ['Seguimiento desde un enlace, sin instalar nada', 'Cada tienda ve sus propios envíos', 'El estado cambia con cada parada'],
          pantalla: 'valpaqSeguimiento',
        },
        {
          nombre: 'La liquidación ya está hecha',
          texto:
            'Al final del día el sistema calcula cuánto le corresponde a cada chofer y cuánto hay que cobrarle a cada cliente, según las entregas y las tarifas. Sin planillas.',
          puntos: ['Liquidación por chofer', 'Lo que hay que cobrarle a cada tienda', 'Tarifas por zona, por cliente y por tipo de envío'],
          pantalla: 'valpaqLiquidacion',
        },
      ],
    },
    planes: [
      { nombre: 'Inicial', para: 'Para la mensajería que arranca', precio: 99000, limite: 'Hasta 2.000 envíos por mes' },
      { nombre: 'Crecimiento', para: 'Para el reparto con varias zonas', precio: 249000, limite: 'Hasta 8.000 envíos por mes', destacado: true },
      { nombre: 'Empresa', para: 'Para el operador logístico', precio: 490000, limite: 'Hasta 20.000 envíos por mes' },
    ],
    registro: null,
    demo: null,
    incluye: [
      'Videollamada de inducción para arrancar',
      'Funciona en el celular de cada chofer, sin comprar equipos',
      'Cargás tus zonas y tus tarifas una sola vez',
      'Un acceso para cada tienda que te despacha',
      'Tus datos se exportan cuando quieras',
    ],
    preguntas: [
      {
        p: '¿Sirve para Envíos Flex de Mercado Libre?',
        r: 'Sí. Cada vendedor autoriza la conexión desde su cuenta de Mercado Libre y sus envíos Flex entran solos, con la dirección y el horario de entrega.',
      },
      {
        p: '¿El chofer necesita un equipo especial?',
        r: 'No. Usa su propio celular: ahí ve la hoja de ruta y registra cada entrega con foto y ubicación.',
      },
      {
        p: '¿Mis clientes pueden ver sus envíos?',
        r: 'Sí. Cada tienda tiene su acceso y ve solo lo suyo: sus envíos, en qué estado están y sus etiquetas.',
      },
      {
        p: '¿Cómo se entera el destinatario?',
        r: 'Cada envío tiene un enlace de seguimiento que se abre desde el celular, sin instalar nada: ve dónde está el paquete y en qué horario llega.',
      },
    ],
  },

  // ⚠️ ValtusCorp NO se muestra con esta ficha. Los proyectos integrales (una
  // operación entera, con condiciones propias de cada cliente) son hoy el
  // centro del sitio: capacidades, proyectos y método, en src/content/sitio.ts.
  // Lo de acá abajo queda como registro de la parte "desarrollos a medida",
  // que es solo una porción de lo que es Corp.
  {
    slug: 'corp',
    nombre: 'ValtusCorp',
    rubro: 'Proyectos integrales y desarrollos a medida',
    quien: 'Para lo que tu negocio hace distinto y ningún sistema de catálogo contempla',
    resumen: 'El software que tu operación necesita y no existe en ningún catálogo.',
    titular: 'Si tu negocio no entra en una plantilla, no lo metas a la fuerza.',
    bajada:
      'Tiendas, portales e integraciones hechas para tu circuito, no adaptadas al nuestro. Empieza siempre por entender cómo trabajás hoy, y esa parte sirve aunque después no nos contrates.',
    linea: 'servicio',
    estado: 'disponible',
    acento: '#6D4AFF',
    funciones: [
      'Plataformas de e-commerce minoristas y mayoristas, construidas, no instaladas',
      'Portales para clientes, proveedores o vendedores',
      'Integraciones con lo que ya usás, y entre sistemas que hoy no se hablan',
      'Módulos propios montados sobre Valtus360',
      'Migraciones desde tu sistema actual, con el historial completo',
      'Auditoría de procesos: qué automatizar, qué simplificar y qué tirar',
    ],
    incluye: [
      'Relevamiento de dos semanas adentro de tu operación',
      'Alcance, cronograma y precio por escrito, con lo que queda afuera también escrito',
      'Puesta en marcha por etapas, sin frenar la operación',
      'Tus datos se exportan cuando quieras',
    ],
    preguntas: [
      {
        p: '¿La auditoría sirve si después no los contrato?',
        r: 'Sí, y es a propósito. Salís con el circuito relevado y con qué conviene cambiar, lo hagamos nosotros o no.',
      },
      {
        p: '¿Cómo sé que no se va a estirar para siempre?',
        r: 'El alcance, el cronograma y el precio van cerrados por escrito antes de empezar, y lo que queda afuera está escrito también.',
      },
    ],
  },

  {
    slug: 'mkt',
    nombre: 'ValtusMKT',
    // Decía "Agencia de marketing digital". Se cambió el 12/11/2026: en las
    // propuestas Valtus se presenta como "gerentes de operación, no una agencia
    // de marketing", y el que lee la propuesta también mira la web.
    rubro: 'Marketing medido en ventas',
    quien: 'Para el que ya tiene algo bueno para vender y necesita que se note',
    resumen: 'Publicidad y redes, medidas contra tu facturación.',
    titular: 'El sistema ordena la operación. El marketing la llena de ventas.',
    bajada:
      'Campañas en Meta y Google con un plan detrás, no publicaciones sueltas a ver qué pasa. Y un panel que cruza lo invertido con lo facturado y con el margen, no con los clics.',
    linea: 'servicio',
    estado: 'disponible',
    acento: '#E84BC7',
    funciones: [
      'Campañas en Meta, Google, Mercado Libre y TikTok',
      'Medición contra la venta real: lo invertido, lo vendido y lo que te quedó',
      'Tus ventas reales vuelven a Meta y a Google, también las del local y las de WhatsApp',
      'Anuncios al día con tu stock y tu margen: lo agotado se pausa solo',
      'Anuncios puestos a prueba: la inversión va al que vende',
      'Campañas a tu propia base por WhatsApp y correo, para que vuelvan a comprar',
      'Revisión de la tienda: si entra gente y no compra, el problema puede ser la tienda',
      'Tus redes, con la misma voz que tus anuncios',
    ],
    incluye: [
      'Se contrata con o sin sistema',
      'Plan mensual con lo que se va a hacer, escrito',
      'Tablero al día de resultados contra facturación',
      'Las cuentas publicitarias quedan a tu nombre',
      'La inversión publicitaria va directo a Meta o Google, no pasa por nosotros',
    ],
    preguntas: [
      {
        p: '¿Tengo que tener un sistema de ustedes?',
        r: 'No. Se contrata solo. Si además tenés Valtus360 o ValtusCRM, la medición deja de depender de los clics y pasa a ser contra tu facturación real.',
      },
      {
        p: '¿La pauta la pago aparte?',
        r: 'Sí. La inversión publicitaria va directo a Meta o a Google y no pasa por Valtus.',
      },
      {
        p: 'Tengo tienda y no vende. ¿Es problema de pauta?',
        r: 'Puede ser el tráfico o puede ser la tienda. Lo miramos antes de proponerte invertir: traer gente a una tienda que no convierte es plata tirada.',
      },
    ],
  },
];

export const porSlug = (slug: string) => PRODUCTOS.find((p) => p.slug === slug);

/** Las cuatro plataformas, en el orden en que se muestran. */
export const SISTEMAS = PRODUCTOS.filter((p) => p.linea === 'sistema');

/** Los dos servicios. */
export const SERVICIOS = PRODUCTOS.filter((p) => p.linea === 'servicio');
