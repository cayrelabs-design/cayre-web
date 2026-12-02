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
//  · Un proyecto se muestra con su estado real. Lo que está en curso dice "en
//    curso"; no se presenta como caso terminado. Sin nombre del cliente salvo
//    autorización expresa.
//  · E-commerce, CRM + IA y marketing digital van con nombre propio: son tres
//    de las seis capacidades y tienen que leerse de un vistazo.

export const portada = {
  etiqueta: 'Consultoría en tecnología de operaciones',
  titulo: 'Tecnología para operaciones complejas.',
  bajada:
    'Estudiamos cómo opera tu empresa y diseñamos, construimos e implementamos la tecnología que la hace rendir: sistemas de gestión, e-commerce, CRM con inteligencia artificial, marketing digital y visibilidad en tiempo real.',
  bajadaCorta: 'Estudiamos cómo opera tu empresa y construimos la tecnología que la hace rendir.',
  ctaPrincipal: 'Hablemos de tu operación',
  ctaSecundario: 'Ver proyectos',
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
      nombre: 'Estudio de la operación',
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
    },
    {
      slug: 'e-commerce',
      nombre: 'E-commerce',
      resumen:
        'Tiendas minoristas y mayoristas hechas para tu circuito, conectadas al stock, a los precios y a la logística reales.',
      titular: 'Una tienda que vende lo que de verdad hay, al precio que de verdad vale.',
      texto:
        'No instalamos una plantilla: construimos la tienda sobre el mismo sistema que maneja tu stock y tus precios. Lo que se muestra es lo que hay, y cada pedido entra directo a la operación.',
      entregables: [
        'Tiendas minoristas y mayoristas construidas, no instaladas',
        'Portal mayorista con cuenta corriente y seguimiento del pedido',
        'Catálogo, stock y precios conectados al sistema de gestión',
        'Medios de pago y envíos integrados al circuito',
        'Integración con las plataformas que ya usás',
      ],
      plataforma: 'valtus360',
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
      nombre: 'Visibilidad en tiempo real',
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

// ⚠️ El estado de cada proyecto es un dato que tiene que confirmar el dueño.
// Los tres salieron de consultas y trabajos que contó el 3/12/2026; los
// estados de acá ("en curso", "en diseño") son la mejor lectura de lo que
// dijo, no un dato verificado. Si un estado cambia, se cambia acá.
export type Proyecto = {
  clave: 'logistica' | 'ecosistema' | 'deposito';
  sector: string;
  estado: 'En curso' | 'En diseño' | 'En producción';
  titulo: string;
  texto: string;
};

export const proyectos: { etiqueta: string; titulo: string; lista: Proyecto[] } = {
  etiqueta: '02 — Proyectos',
  titulo: 'Problemas de operación distintos. El mismo rigor para resolverlos.',
  lista: [
    {
      clave: 'logistica',
      sector: 'Logística y distribución',
      estado: 'En curso',
      titulo: 'Seguimiento en vivo de toda la operatoria de una red logística',
      texto: 'Cada unidad, cada entrega y cada demora, visibles en un solo tablero mientras ocurren.',
    },
    {
      clave: 'ecosistema',
      sector: 'Retail con sucursales',
      estado: 'En curso',
      titulo: 'Un ecosistema de venta online, administración y agentes de IA',
      texto:
        'Comercio electrónico, gestión interna de todas las sucursales y atención automatizada, sobre una misma base.',
    },
    {
      clave: 'deposito',
      sector: 'Depósitos',
      estado: 'En diseño',
      titulo: 'Control de depósito con drones y cámaras infrarrojas',
      texto:
        'Inventario y detección de anomalías sin detener la operación ni subir a una persona a la estantería.',
    },
  ],
};

export const metodo = {
  etiqueta: '03 — Método',
  titulo: 'Primero entendemos la operación. Después escribimos la primera línea de código.',
  pasos: [
    { nombre: 'Estudiar', texto: 'Semanas adentro de la operación, área por área, hasta tener el circuito real por escrito.' },
    { nombre: 'Diseñar', texto: 'La solución, su alcance y su orden. Lo que queda afuera también se escribe.' },
    { nombre: 'Construir', texto: 'Sobre plataformas propias que ya funcionan, con desarrollo a medida encima.' },
    { nombre: 'Implementar', texto: 'Por etapas, con la operación andando y el equipo capacitado en cada una.' },
    { nombre: 'Optimizar', texto: 'Medimos contra el punto de partida y ajustamos lo que no rinde.' },
  ],
  principios: [
    { titulo: 'Un equipo, de punta a punta', texto: 'El que estudia la operación es el mismo que después construye y responde.' },
    { titulo: 'Tecnología propia', texto: 'Si falta una función, se desarrolla. No dependemos de un proveedor externo.' },
    { titulo: 'Todo por escrito', texto: 'Alcance, plazos y condiciones cerrados antes de empezar cada etapa.' },
  ],
};

export const plataformas = {
  etiqueta: '04 — Plataformas',
  titulo: 'No empezamos de cero.',
  texto:
    'Tres plataformas propias, en uso todos los días, son la base sobre la que construimos cada proyecto. Acortan los plazos y bajan el riesgo.',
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
  clientesTitulo: 'Trabajan con Valtus',
  titulo: 'Contanos cómo opera tu empresa.',
  texto:
    'Una primera conversación para entender el problema y decirte, con franqueza, si lo podemos resolver y cómo.',
};

/** El menú. Cada entrada lleva a una sección de la portada. */
export const menu = [
  { href: '/#capacidades', etiqueta: 'Capacidades' },
  { href: '/#proyectos', etiqueta: 'Proyectos' },
  { href: '/#metodo', etiqueta: 'Método' },
  { href: '/#plataformas', etiqueta: 'Plataformas' },
];
