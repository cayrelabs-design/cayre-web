// Los textos del sitio nuevo (diciembre de 2026).
//
// Valtus se presenta como lo que es: una consultora que estudia cómo opera una
// empresa y diseña, construye e implementa la tecnología que la hace rendir.
// Antes el sitio vendía sistemas para pymes; ese concepto quedó atrás por
// decisión del dueño (3/12/2026).
//
// Reglas de estos textos:
//
//  · Le hablamos a la Argentina: de vos, en tono sobrio.
//  · "Primer nivel" se demuestra, no se escribe. Ningún superlativo, ninguna
//    cifra, ningún "líderes". (Sigue valiendo la regla de honestidad: no se
//    publican antigüedad, cantidad de clientes, testimonios ni estadísticas.)
//  · Es un sitio comercial: los proyectos se cuentan como soluciones, SIN
//    cartel de avance ("en curso", "en diseño"). Decisión del dueño, 2/12/2026.
//    Sin nombre del cliente salvo autorización expresa.
//  · E-commerce, CRM + IA y marketing digital van con nombre propio: son tres
//    de las seis capacidades y tienen que leerse de un vistazo.

import type { ClaveDePantalla } from '@/components/MuroDeSoluciones';

export const portada = {
  etiqueta: 'Consultoría · Software · E-commerce · Marketing',
  // Tres renglones: cada uno entra por separado. El último va en color.
  titulo: ['Hacemos crecer', 'empresas con', 'tecnología.'],
  bajada:
    'Estudiamos cómo funciona tu negocio y construimos lo que necesita para vender más y trabajar mejor.',
  ctaPrincipal: 'Quiero una reunión',
  ctaSecundario: 'Ver qué hacemos',
};

/**
 * La lista de servicios de la portada: el orden comercial y la frase que vende
 * cada uno. Los datos de cada servicio (nombre, página, entregables) siguen
 * en `capacidades`, más abajo.
 */
export const servicios: { etiqueta: string; titulo: string; orden: string[]; gancho: Record<string, string> } = {
  etiqueta: 'Qué hacemos',
  titulo: 'Todo lo que tu empresa necesita para crecer.',
  orden: [
    'e-commerce',
    'sistemas-de-gestion',
    'crm-ia',
    'marketing-digital',
    'visibilidad-en-tiempo-real',
    'estudio-de-la-operacion',
  ],
  gancho: {
    'e-commerce': 'Tu tienda propia, funcionando en 7 días. Sin comisión por venta.',
    'sistemas-de-gestion': 'Stock, ventas, caja y facturación en un solo lugar.',
    'crm-ia': 'Agentes de inteligencia artificial que atienden y venden a toda hora.',
    'marketing-digital': 'Campañas que se miden en ventas, no en clics.',
    'visibilidad-en-tiempo-real': 'Tu empresa entera en una pantalla, mientras pasa.',
    'estudio-de-la-operacion': 'Miramos tu negocio de punta a punta y te decimos por dónde empezar.',
  },
};

export type Capacidad = {
  slug: string;
  nombre: string;
  /** Una oración: lo que se lee en la lista de la portada. */
  resumen: string;
  /** El titular de su página propia. */
  titular: string;
  /** Dos o tres oraciones para la página. */
  texto: string;
  /** Qué se entrega. Cada renglón tiene que poder mostrarse o explicarse. */
  entregables: string[];
  /** La plataforma propia sobre la que se apoya, si la hay (slug de productos.ts). */
  plataforma?: 'valtus360' | 'crm' | 'pos';
  /** El título para Google y para la pestaña: con las palabras que la gente busca. */
  tituloSeo?: string;
  /** El texto del botón de contacto de su página. */
  boton?: string;
  /** Trabajos nuestros que están funcionando y se pueden abrir. */
  enProduccion?: { titulo: string; lista: TrabajoReal[] };
  /** El mensaje que ya viene escrito al tocar WhatsApp desde su página. */
  whatsapp?: string;
  /** Cómo se hace ESTE servicio, paso a paso. Si falta, va el método general. */
  pasos?: { titulo: string; lista: { nombre: string; texto: string }[] };
  /** Lo que se pregunta antes de contratar, con la respuesta que cierra la duda. */
  preguntas?: { pregunta: string; respuesta: string }[];
  /** La oferta en frases cortas: pasan en la cinta, debajo de la presentación. */
  cinta?: string[];
  /** Los tres números de la oferta, en grande. Son condiciones, no resultados. */
  cifras?: { numero: string; unidad: string; rotulo: string }[];
  /** Lo que incluye, de a una cosa por vez: cada tramo muestra su pantalla. */
  recorrido?: {
    titulo: string;
    lista: { nombre: string; texto: string; puntos: string[]; pantalla: ClaveDePantalla }[];
  };
};

/**
 * Un trabajo real, publicado y con el permiso del cliente.
 *
 * Regla: acá solo va lo que el visitante puede comprobar abriendo el enlace.
 * `rasgos` describe lo que se ve en ese sitio, no lo que nos gustaría decir.
 * Y solo entran tiendas PROPIAS hechas por nosotros: una tienda armada sobre
 * una plataforma alquilada contradice lo que promete esta página.
 */
export type TrabajoReal = {
  cliente: string;
  rubro: string;
  /** Como se lee en la barra del navegador. */
  direccion: string;
  url: string;
  /** Captura real del sitio, en /public/casos. */
  foto: string;
  /** La página entera (1200 × 3000): se recorre sola adentro de la ventana. */
  fotoLarga?: string;
  rasgos: string[];
};

export const capacidades: {
  etiqueta: string;
  titulo: string;
  lista: Capacidad[];
} = {
  etiqueta: '01 — Capacidades',
  titulo: 'Seis frentes. Un solo equipo responsable.',
  lista: [
    {
      slug: 'estudio-de-la-operacion',
      nombre: 'Consultoría de operaciones',
      resumen:
        'Relevamos el circuito real, medimos dónde se pierde tiempo, stock y margen, y definimos qué conviene resolver primero.',
      titular: 'Antes de proponer tecnología, entendemos cómo trabaja tu empresa.',
      texto:
        'Entramos a la operación, área por área, y la seguimos de punta a punta: desde que entra un pedido hasta que se cobra y se entrega. De ahí sale qué conviene automatizar, qué simplificar y qué dejar como está.',
      entregables: [
        'Relevamiento presencial, área por área',
        'El circuito real por escrito: quién hace qué y con qué herramienta',
        'Punto de partida medido con los números de tu propia operación',
        'Qué automatizar, qué simplificar y qué tirar, por orden de prioridad',
        'Alcance, etapas y condiciones cerrados antes de construir',
      ],
    },
    {
      slug: 'sistemas-de-gestion',
      nombre: 'Sistemas de gestión',
      resumen:
        'Stock, ventas, compras, tesorería y facturación sobre una sola base, para una sucursal o para toda la red.',
      titular: 'Toda la empresa trabajando sobre la misma información.',
      texto:
        'Construimos el sistema que ordena la operación diaria: lo que se vende en un canal no se vuelve a vender en otro, la caja cierra el mismo día y cada movimiento queda con su autor y su hora.',
      entregables: [
        'Stock con ubicaciones, varios depósitos y transferencias',
        'Ventas y punto de venta con caja, turnos y arqueo',
        'Clientes, cuentas corrientes y cobranzas',
        'Tesorería: bancos, cajas y cheques',
        'Permisos por rol, con registro de cada movimiento',
        'Migración desde tu sistema actual, con el historial',
      ],
      plataforma: 'valtus360',
      tituloSeo: 'Sistema de gestión para pymes: stock, ventas y facturación',
      boton: 'Quiero mi sistema',
      whatsapp: 'Hola Valtus, quiero un sistema de gestión para mi empresa.',
      cinta: [
        'Stock',
        'Ventas',
        'Compras',
        'Caja',
        'Tesorería',
        'Facturación por ARCA',
        'Cuentas corrientes',
        'Varios depósitos',
        'Permisos por rol',
        'Migración con historial',
      ],
      // Condiciones del sistema, no resultados: una base, las áreas que cubre.
      cifras: [
        { numero: '1', unidad: 'base', rotulo: 'Toda la empresa trabaja sobre la misma información.' },
        { numero: '6', unidad: 'áreas', rotulo: 'Stock, ventas, compras, caja, tesorería y facturación, conectadas.' },
        { numero: '0', unidad: 'planillas', rotulo: 'Lo que hoy vive en Excel y en cuadernos pasa al sistema.' },
      ],
      recorrido: {
        titulo: 'Un sistema. Todas las áreas de tu empresa.',
        lista: [
          {
            nombre: 'Stock que coincide con la realidad',
            texto:
              'Sabés qué tenés, dónde está y cuánto vale, sin salir a contar. Cada producto con su ubicación, en un depósito o en varios.',
            puntos: ['Ubicaciones y varios depósitos', 'Transferencias entre sucursales', 'Lo que está bajo mínimo, a la vista'],
            pantalla: 'gestionStock',
          },
          {
            nombre: 'Ventas y caja que cierran en el día',
            texto:
              'Punto de venta con caja, turnos y arqueo. Y como todos los canales venden sobre el mismo stock, lo que se vendió en el local no se vuelve a vender online.',
            puntos: [
              'Punto de venta con caja y turnos',
              'Arqueo al cierre de cada turno',
              'Local, tienda online y mayoristas sobre el mismo stock',
            ],
            pantalla: 'gestionVentas',
          },
          {
            nombre: 'Cuentas corrientes al día',
            texto:
              'Cada cliente con su cuenta: qué compró, qué pagó y cuánto debe hoy. Cobrar deja de depender de la memoria de alguien.',
            puntos: ['Cuenta corriente por cliente', 'Cobranzas registradas', 'El saldo de cada cliente, a la vista'],
            pantalla: 'gestionCuentas',
          },
          {
            nombre: 'Sabés dónde está la plata',
            texto:
              'Bancos, cajas y cheques en un solo lugar. Abrís el sistema y ves cuánto hay disponible y dónde, sin llamar a nadie.',
            puntos: ['Bancos y cajas', 'Cheques', 'El disponible del día, cuenta por cuenta'],
            pantalla: 'gestionTesoreria',
          },
          {
            nombre: 'Facturación por ARCA, sin doble carga',
            texto: 'La factura sale del mismo pedido. Nadie vuelve a tipear la venta en otro sistema.',
            puntos: ['Factura electrónica por ARCA', 'Sale del pedido, sin volver a cargar', 'Ventas y compras en la misma base'],
            pantalla: 'gestionFactura',
          },
          {
            nombre: 'Cada movimiento, con nombre y hora',
            texto:
              'Cada persona ve y hace solo lo que le corresponde. Y todo lo que se mueve queda registrado: quién, qué y cuándo.',
            puntos: ['Permisos por rol', 'Registro de cada movimiento', 'Para una sucursal o para toda la red'],
            pantalla: 'gestionRegistro',
          },
        ],
      },
    },
    {
      slug: 'e-commerce',
      nombre: 'E-commerce',
      resumen:
        'Tu tienda online propia funcionando en 7 días, con stock y facturación por ARCA incluidos. Venta al público y mayorista, MercadoPago, MODO, envíos y SEO. Sin comisión por venta.',
      tituloSeo: 'Tienda online a medida en 7 días',
      boton: 'Quiero mi tienda',
      titular: 'Vendé online al público y a tus mayoristas, desde un solo sistema.',
      texto:
        'Tu tienda propia, hecha a medida de cómo vendés. Nos pasás tus productos y en 7 días está funcionando. Trae adentro lo que en otras tiendas se contrata aparte: controla tu stock y factura por ARCA en cada venta. Cobra con MercadoPago y MODO, y suma cuotas, cupones, carritos abandonados y email marketing. Y lo que vendés es tuyo: no cobramos comisión por venta.',
      // Los cuatro primeros son los que se ven en la portada.
      entregables: [
        'Tu tienda propia funcionando en 7 días',
        'Stock y facturación por ARCA incluidos: no contratás otro sistema',
        'Venta al público y portal mayorista con cuenta corriente',
        'Sin comisión por venta: lo que vendés es tuyo',
        'MercadoPago, MODO, cuotas y promociones bancarias',
        'Mudanza desde tu tienda actual, sin dejar de vender',
        'Envíos con Correo Argentino, EnvíoPack, Jipink y otros',
        'Cupones, carritos abandonados, newsletter y email marketing',
        'Posicionamiento en Google trabajado todos los meses',
        'Panel propio con tus visitas y de dónde llega cada cliente',
        'Alojamiento y soporte incluidos en el mantenimiento mensual',
      ],
      whatsapp: 'Hola Valtus, quiero mi tienda online.',
      cinta: [
        'Tu tienda en 7 días',
        'Sin comisión por venta',
        'Stock incluido',
        'Factura por ARCA',
        'MercadoPago y MODO',
        'Portal mayorista',
        'Cuotas y promociones',
        'Envíos a todo el país',
        'Posicionamiento en Google',
      ],
      cifras: [
        { numero: '7', unidad: 'días', rotulo: 'Desde que nos pasás tus productos hasta que tu tienda funciona.' },
        { numero: '0', unidad: '%', rotulo: 'De comisión por venta. Lo que vendés es tuyo.' },
        { numero: '1', unidad: 'sistema', rotulo: 'Tienda, stock y facturación por ARCA. No contratás nada aparte.' },
      ],
      recorrido: {
        titulo: 'Todo lo que trae. Sin contratar nada aparte.',
        lista: [
          {
            nombre: 'Tu tienda, en 7 días',
            texto:
              'Hecha a medida de cómo vendés, no sobre una plantilla. Nos pasás el listado y las fotos de tus productos, y en una semana está lista para navegar, comprar y cobrar.',
            puntos: [
              'Diseño a medida de tu marca',
              'Mudanza desde tu tienda actual, sin dejar de vender',
              'Alojamiento y soporte incluidos',
            ],
            pantalla: 'tienda',
          },
          {
            nombre: 'Stock y factura, adentro',
            texto:
              'Lo que en otras tiendas se contrata aparte, acá viene incluido. Cada venta descuenta el stock y emite la factura por ARCA, sola.',
            puntos: ['Stock al día en cada venta', 'Factura electrónica por ARCA', 'Un solo sistema: no pagás otro'],
            pantalla: 'automatizacion',
          },
          {
            nombre: 'Público y mayoristas',
            texto:
              'Una sola tienda para tus dos negocios. El público compra como en cualquier tienda. Tus mayoristas entran con su cuenta, ven sus precios y compran contra su cuenta corriente.',
            puntos: [
              'Una lista de precios para cada cliente',
              'Cuenta corriente y seguimiento del pedido',
              'El mismo catálogo y el mismo stock',
            ],
            pantalla: 'mayoristaDeLaTienda',
          },
          {
            nombre: 'Cobrás y enviás sin vueltas',
            texto:
              'Tu cliente paga como quiere y recibe donde quiere. Vos seguís cada pedido, de la compra a la entrega.',
            puntos: ['MercadoPago y MODO', 'Cuotas y promociones bancarias', 'Correo Argentino, EnvíoPack, Jipink y otros'],
            pantalla: 'seguimiento',
          },
          {
            nombre: 'Herramientas para vender más',
            texto: 'Tu tienda no se queda esperando a que el cliente vuelva: lo va a buscar.',
            puntos: ['Cupones de descuento', 'Recuperación de carritos abandonados', 'Newsletter y email marketing'],
            pantalla: 'promociones',
          },
          {
            nombre: 'Te encuentran en Google',
            texto:
              'Una tienda que nadie encuentra no vende. Todos los meses trabajamos tu posición en Google, y en tu panel ves cuánta gente entra y de dónde llega.',
            puntos: [
              'Posicionamiento trabajado todos los meses',
              'Panel propio con tus visitas',
              'De dónde llega cada cliente',
            ],
            pantalla: 'visitas',
          },
        ],
      },
      pasos: {
        titulo: 'Nos pasás tus productos. En 7 días, tu tienda funciona.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'Tus productos', texto: 'Nos pasás el listado y las fotos. Con eso alcanza: ahí empiezan a correr los 7 días.' },
          { nombre: 'La construimos', texto: 'A medida de cómo vendés: catálogo, medios de pago, envíos y tu portal mayorista.' },
          { nombre: 'Día 7: funciona', texto: 'Recibís tu tienda lista para navegar, comprar y cobrar.' },
          { nombre: 'La ajustamos', texto: 'La revisás con nosotros y hacemos los cambios que quieras.' },
          { nombre: 'Sale a vender', texto: 'Queda publicada, con alojamiento y soporte. Y todos los meses trabajamos tu posición en Google.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿En cuánto tiempo tengo mi tienda?',
          respuesta:
            'En 7 días. Corren desde que nos pasás el listado y las fotos de tus productos, y al terminar tenés la tienda funcionando: se puede navegar, comprar y cobrar. La revisás, hacemos los cambios que quieras y sale a vender.',
        },
        {
          pregunta: '¿Qué necesito para empezar?',
          respuesta: 'El listado de tus productos y sus fotos. Nada más. Del resto nos ocupamos nosotros.',
        },
        {
          pregunta: '¿Necesito otro sistema para el stock y la facturación?',
          respuesta:
            'No. La tienda controla tu stock y emite la factura por ARCA en cada venta. En otras plataformas eso se contrata aparte; acá viene incluido.',
        },
        {
          pregunta: 'Ya tengo una tienda en otra plataforma. ¿Puedo pasarme?',
          respuesta:
            'Sí, y es todavía más fácil: partimos de tu tienda actual, con tus productos y tus fotos, así que no tenés que armar nada. Mientras construimos la nueva, la que tenés sigue vendiendo.',
        },
        {
          pregunta: '¿Me cobran comisión por cada venta?',
          respuesta:
            'No. Pagás el desarrollo y un mantenimiento mensual. Vendas lo que vendas, no nos quedamos con un porcentaje: lo que vendés es tuyo.',
        },
        {
          pregunta: '¿Qué incluye el mantenimiento mensual?',
          respuesta:
            'El alojamiento de la tienda y el soporte: si necesitás algo, nos escribís y lo resolvemos. Además, todos los meses trabajamos tu posicionamiento en Google y tenés tu panel con las visitas y de dónde llega cada cliente.',
        },
        {
          pregunta: '¿De quién son el dominio y los datos?',
          respuesta:
            'Tuyos. El dominio es tuyo, y tus clientes, tus pedidos y tus productos también. La tienda corre sobre nuestra plataforma: por eso la tenés en 7 días y la mantenemos nosotros, sin que te ocupes de nada técnico.',
        },
        {
          pregunta: '¿Cómo cobro y cómo envío?',
          respuesta:
            'Cobrás con MercadoPago y MODO, con cuotas y promociones bancarias. Los envíos se conectan con Correo Argentino, EnvíoPack, Jipink y otros operadores.',
        },
        {
          pregunta: '¿Puedo venderles a mis mayoristas desde la misma tienda?',
          respuesta:
            'Sí. Tus mayoristas entran con su cuenta, ven sus precios, compran contra su cuenta corriente y siguen su pedido. Todo sobre el mismo catálogo y el mismo stock que la venta al público.',
        },
        {
          pregunta: '¿Qué trae para vender más?',
          respuesta:
            'Cupones de descuento, recuperación de carritos abandonados, newsletter y email marketing, cuotas y promociones bancarias. Y si necesitás algo que no está, lo desarrollamos.',
        },
      ],
      plataforma: 'valtus360',
      enProduccion: {
        titulo: 'Tiendas nuestras, vendiendo hoy.',
        lista: [
          {
            cliente: 'Porcenot',
            rubro: 'Revestimientos y pisos',
            direccion: 'porcenot.com.ar',
            url: 'https://www.porcenot.com.ar',
            foto: '/casos/porcenot-tienda.webp',
            fotoLarga: '/casos/porcenot-tienda-larga.webp',
            rasgos: [
              'Calculadora: el cliente pone las medidas de su pared y sabe cuántas placas necesita y cuánto sale',
              'Venta al público y acceso para mayoristas en la misma tienda',
              'Asistente de compra: con cuatro o cinco preguntas muestra qué sirve para cada ambiente',
              'Más de 300 productos publicados',
            ],
          },
          {
            cliente: 'Ibérico',
            rubro: 'Distribuidora mayorista de alimentos',
            direccion: 'distribuidoraiberico.com.ar',
            url: 'https://www.distribuidoraiberico.com.ar',
            foto: '/casos/iberico-tienda.webp',
            fotoLarga: '/casos/iberico-tienda-larga.webp',
            rasgos: [
              'Tienda solo para mayoristas: los precios se ven al ingresar con la cuenta',
              'Cuenta corriente, y pago en efectivo, transferencia o cheque',
              'Pedido por código: el cliente pega su lista y va directo al carrito',
              '341 artículos en diez rubros',
            ],
          },
        ],
      },
    },
    {
      slug: 'crm-ia',
      nombre: 'CRM + IA',
      resumen:
        'Agentes de inteligencia artificial que atienden, califican y venden por tus canales, con la información del sistema en la mano.',
      titular: 'Agentes de IA que atienden con los datos reales de tu empresa.',
      texto:
        'Un agente que responde consultas de una lista sirve poco. Los nuestros trabajan adentro del sistema: ven el stock, el precio y la cuenta del cliente, y cuando hace falta una persona le pasan la conversación con todo el contexto.',
      entregables: [
        'Una sola bandeja para WhatsApp, Instagram y el chat de la tienda',
        'Agentes que califican al cliente y dejan la venta lista para cerrar',
        'Stock, precio y cuenta corriente a la vista del agente',
        'Embudo comercial con dueño, fecha y próximo paso',
        'Ficha única de cliente con el historial de todos los canales',
        'Cada venta vuelve a las plataformas de pauta, para afinarla',
      ],
      plataforma: 'crm',
    },
    {
      slug: 'marketing-digital',
      nombre: 'Marketing digital',
      resumen:
        'Campañas, contenido y posicionamiento medidos contra la venta cerrada, no contra los clics.',
      titular: 'Marketing que se mide contra lo que facturás.',
      texto:
        'Planificamos y ejecutamos la pauta, el contenido y el posicionamiento con un plan detrás. Y como el sistema sabe qué se vendió, la medición es contra la facturación y el margen, no contra el alcance.',
      entregables: [
        'Estrategia y campañas en Meta y Google Ads',
        'Contenido, identidad y redes con una sola voz',
        'Medición contra la venta real: invertido, facturado y margen',
        'Revisión de la tienda antes de invertir en traerle gente',
        'Plan mensual por escrito',
      ],
    },
    {
      slug: 'visibilidad-en-tiempo-real',
      nombre: 'Dashboards',
      resumen:
        'Flotas, depósitos y sucursales a la vista mientras operan: seguimiento en vivo, sensores, visión por computadora y drones.',
      titular: 'La operación a la vista mientras ocurre, no en el informe del mes siguiente.',
      texto:
        'Cuando la operación está repartida entre vehículos, depósitos y sucursales, el problema es enterarse a tiempo. Diseñamos e integramos la tecnología para verla en vivo y para que el sistema avise antes de que alguien tenga que ir a mirar.',
      entregables: [
        'Seguimiento en vivo de unidades y entregas',
        'Tableros de operación que se alimentan solos',
        'Lectura con escáner, código de barras y QR en cada movimiento',
        'Integración de sensores y cámaras al sistema',
        'Relevamiento de depósitos con drones e imagen infrarroja',
      ],
    },
  ],
};

export const capacidadPorSlug = (slug: string) => capacidades.lista.find((c) => c.slug === slug);

export type Proyecto = {
  clave: 'logistica' | 'ecosistema' | 'deposito';
  sector: string;
  titulo: string;
  texto: string;
};

export const proyectos: { etiqueta: string; titulo: string; texto: string; lista: Proyecto[] } = {
  etiqueta: 'Soluciones a medida',
  titulo: 'Si no existe, lo construimos.',
  texto:
    'Hay operaciones que ningún sistema enlatado resuelve. Las estudiamos, diseñamos la solución y la construimos de cero.',
  lista: [
    {
      clave: 'logistica',
      sector: 'Logística y distribución',
      titulo: 'Seguimiento en vivo para una red logística',
      texto: 'Cada unidad, cada entrega y cada demora, visibles en un solo tablero mientras ocurren.',
    },
    {
      clave: 'ecosistema',
      sector: 'Retail con sucursales',
      titulo: 'Venta online, sucursales y agentes de IA en un solo sistema',
      texto:
        'Comercio electrónico, gestión interna de todas las sucursales y atención automatizada, sobre una misma base.',
    },
    {
      clave: 'deposito',
      sector: 'Depósitos',
      titulo: 'Control de depósito con drones e infrarrojo',
      texto:
        'Inventario y detección de anomalías sin detener la operación ni subir a una persona a la estantería.',
    },
  ],
};

export const metodo = {
  etiqueta: 'Cómo trabajamos',
  titulo: 'Primero entendemos tu negocio. Después construimos.',
  pasos: [
    { nombre: 'Escuchamos', texto: 'Entramos a tu empresa y vemos cómo se trabaja de verdad.' },
    { nombre: 'Diseñamos', texto: 'Te mostramos la solución, con alcance y plazos por escrito.' },
    { nombre: 'Construimos', texto: 'Sobre plataformas propias que ya funcionan. Por eso llegamos antes.' },
    { nombre: 'Implementamos', texto: 'Por etapas, sin frenar tu operación y con tu equipo capacitado.' },
    { nombre: 'Mejoramos', texto: 'Medimos resultados y ajustamos. No desaparecemos al entregar.' },
  ],
  principios: [
    { titulo: 'Un equipo, de punta a punta', texto: 'El que estudia la operación es el mismo que después construye y responde.' },
    { titulo: 'Tecnología propia', texto: 'Si falta una función, se desarrolla. No dependemos de un proveedor externo.' },
    { titulo: 'Todo por escrito', texto: 'Alcance, plazos y condiciones cerrados antes de empezar cada etapa.' },
  ],
};

export const plataformas = {
  etiqueta: 'Plataformas propias',
  titulo: 'No arrancamos de cero.',
  texto:
    'Tenemos tres plataformas propias funcionando todos los días. Tu proyecto se construye sobre ellas: menos espera, menos riesgo.',
  lista: [
    {
      slug: 'valtus360',
      rubro: 'Operación completa',
      nombre: 'Valtus360',
      texto: 'Depósito, locales, mayorista y tienda online sobre un solo stock, con caja, tesorería y permisos por rol.',
    },
    {
      slug: 'crm',
      rubro: 'Comercial con IA',
      nombre: 'ValtusCRM',
      texto: 'Atención y venta por todos los canales, con agentes de inteligencia artificial adentro del sistema.',
    },
    {
      slug: 'pos',
      rubro: 'Punto de venta',
      nombre: 'ValtusPOS',
      texto: 'Venta, caja e inventario para comercios y sucursales, listo para crecer hacia la operación completa.',
    },
  ],
  industriasTitulo: 'Industrias',
  industrias: [
    'Logística y distribución',
    'Retail con sucursales',
    'Fabricación e importación',
    'Consumo masivo',
    'Indumentaria',
  ],
};

export const cierre = {
  clientesTitulo: 'Empresas que trabajan con Valtus',
  titulo: '¿Hablamos?',
  texto: 'Contanos qué querés resolver. La primera reunión es sin cargo: salís sabiendo por dónde empezar.',
  // Qué pasa después de enviar. No promete nada nuevo: el plazo de respuesta
  // es el del mensaje de "recibimos tu consulta" y lo de "por escrito" es el
  // paso 2 de Cómo trabajamos.
  pasosTitulo: 'Qué pasa después',
  pasos: [
    'Te respondemos en menos de 4 horas hábiles.',
    'Hacemos una primera reunión, sin cargo, para entender tu operación.',
    'Si seguimos, la propuesta llega con alcance y plazos por escrito.',
  ],
};

/** El menú. Cada entrada lleva a una sección de la portada. */
export const menu = [
  { href: '/#capacidades', etiqueta: 'Servicios' },
  { href: '/#plataformas', etiqueta: 'Plataformas' },
  { href: '/#proyectos', etiqueta: 'A medida' },
  { href: '/#metodo', etiqueta: 'Cómo trabajamos' },
];
