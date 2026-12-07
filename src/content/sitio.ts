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
//    de las siete capacidades y tienen que leerse de un vistazo.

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
  etiqueta: 'Servicios · Lo hacemos nosotros',
  titulo: 'Todo lo que tu empresa necesita para crecer.',
  orden: [
    'e-commerce',
    'sistemas-de-gestion',
    'crm-ia',
    'marketing-digital',
    'visibilidad-en-tiempo-real',
    'desarrollo-a-medida',
    'estudio-de-la-operacion',
  ],
  gancho: {
    'e-commerce': 'Tu tienda propia, funcionando en 7 días. Sin comisión por venta.',
    'sistemas-de-gestion': 'Toda tu empresa en un solo sistema. Sin límite de usuarios.',
    'crm-ia': 'Agentes de inteligencia artificial que atienden y venden a toda hora.',
    'marketing-digital': 'Campañas que se miden en ventas, no en clics.',
    'visibilidad-en-tiempo-real': 'Tu empresa entera en una pantalla, mientras pasa.',
    'desarrollo-a-medida': 'La app de tu empresa, conectada a tu stock, tus pedidos y tu caja.',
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
  /**
   * La invitación a probar el servicio hablando con nuestro agente. Va primera
   * entre las preguntas y SOLO si el chat está encendido (src/lib/agente/activo.ts):
   * la página no invita a usar algo que no está.
   */
  prueba?: { pregunta: string; respuesta: string };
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
  titulo: 'Siete frentes. Un solo equipo responsable.',
  lista: [
    {
      slug: 'estudio-de-la-operacion',
      nombre: 'Consultoría de operaciones',
      resumen:
        'Estudiamos cómo trabaja tu empresa, medimos con tus números dónde se pierde tiempo, stock y plata, y te entregamos un plan por etapas de qué resolver primero.',
      titular: 'Un diagnóstico que termina en un plan, no en un cajón.',
      texto:
        'Un consultor común te entrevista, te deja un informe y se va. Nosotros entramos a tu operación, la medimos con tus propios números y te entregamos un plan por etapas, con fechas. Y si querés, lo construimos nosotros: el que estudia es el que después responde.',
      // Los cuatro primeros son los que se ven en la portada.
      entregables: [
        'El circuito real de tu empresa, del pedido a la cobranza',
        'Cada problema medido en horas y en pesos, con tus números',
        'Qué automatizar, qué simplificar y qué dejar como está',
        'Un plan por etapas, con alcance y fechas por escrito',
        'Relevamiento en tu empresa, área por área',
        'Entrevistas con la gente que hace el trabajo',
        'Cuánto te cuesta hoy procesar cada pedido',
        'Por dónde empezar, y por qué',
        'El plan presentado a vos y a tu equipo',
        'El mismo equipo que estudia es el que construye',
        'Volvemos a medir cuando está funcionando',
      ],
      tituloSeo: 'Consultoría de operaciones y procesos: diagnóstico y plan para tu empresa',
      boton: 'Quiero mi diagnóstico',
      whatsapp: 'Hola Valtus, quiero un diagnóstico de mi operación.',
      cinta: [
        'Diagnóstico',
        'En tu empresa',
        'Con tus números',
        'Del pedido a la cobranza',
        'Área por área',
        'En horas y en pesos',
        'Qué automatizar',
        'Qué simplificar',
        'Qué dejar como está',
        'Plan por etapas',
        'Con fechas',
        'Por escrito',
        'Tu equipo adentro',
        'Lo construimos nosotros',
        'Volvemos a medir',
      ],
      // Condiciones de la oferta, no resultados. No se publica cómo se cobra
      // (Leo, 7/12/2026).
      cifras: [
        { numero: '3', unidad: 'respuestas', rotulo: 'Qué automatizar, qué simplificar y qué dejar como está. Por orden de prioridad.' },
        { numero: '1', unidad: 'equipo', rotulo: 'El que estudia tu operación es el mismo que después la construye y responde.' },
        { numero: '0', unidad: 'recetas', rotulo: 'No traemos el diagnóstico armado. Sale de tus números y de tu gente.' },
      ],
      // El servicio completo. La investigación y las decisiones están en el
      // informe (ValtusERP/reports/ValtusConsultoria_producto_2026-12.md).
      recorrido: {
        titulo: 'Entramos, medimos y te decimos por dónde empezar.',
        lista: [
          {
            nombre: 'Vemos cómo se trabaja de verdad',
            texto:
              'Lo que dice el procedimiento y lo que pasa en el depósito no siempre coinciden. Entramos a tu empresa y seguimos un pedido de punta a punta: quién lo toca, con qué herramienta y cuánto tarda en cada paso.',
            puntos: [
              'En tu empresa, área por área',
              'Del pedido a la cobranza y a la entrega',
              'Quién hace qué, y con qué herramienta',
            ],
            pantalla: 'consCircuito',
          },
          {
            nombre: 'Escuchamos a quien hace el trabajo',
            texto:
              'El que carga el pedido dos veces sabe dónde está el problema mejor que nadie. Hablamos con ventas, depósito y administración, no solo con la dirección. Y tu equipo llega al cambio sabiendo por qué se hace.',
            puntos: [
              'Entrevistas con cada sector',
              'Lo que se hace por costumbre y nadie revisó',
              'Tu equipo, parte del plan desde el primer día',
            ],
            pantalla: 'consEquipo',
          },
          {
            nombre: 'Medimos con tus números',
            texto:
              'Una opinión se discute; un número, no. Tomamos los datos de tus sistemas y de tus planillas y medimos cuánto tarda cada paso, cuántas veces se carga lo mismo y cuánto se pierde. Ese es tu punto de partida.',
            puntos: [
              'Con tus pedidos, tu stock y tu caja reales',
              'Cuánto tarda cada paso de verdad',
              'Un punto de partida para comparar después',
            ],
            pantalla: 'consMedicion',
          },
          {
            nombre: 'Cada problema, en pesos',
            texto:
              'No todos los problemas valen lo mismo. A cada uno le ponemos lo que te cuesta por mes, en horas y en plata, para que decidas con la cuenta hecha y no por el que más molesta.',
            puntos: [
              'Cuánto te cuesta procesar cada pedido',
              'Horas que se van en cargar dos veces',
              'Ventas que se caen por falta de stock',
            ],
            pantalla: 'consCosto',
          },
          {
            nombre: 'Qué automatizar, qué simplificar y qué dejar',
            texto:
              'No todo se arregla con un sistema. Hay cosas que conviene automatizar, cosas que alcanza con ordenar y cosas que funcionan bien y no hay que tocar. Te lo decimos, aunque signifique construir menos.',
            puntos: [
              'Cada proceso, con su recomendación',
              'También lo que no conviene tocar',
              'Por dónde empezar, y por qué',
            ],
            pantalla: 'consPrioridad',
          },
          {
            nombre: 'Un plan por etapas, con fecha',
            texto:
              'El diagnóstico no termina en recomendaciones: termina en un plan. Etapas cortas, cada una con lo que resuelve y cuándo se entrega, ordenadas para que la primera ya te sirva sola.',
            puntos: [
              'Etapas que sirven por sí solas',
              'Qué resuelve cada una, y cuándo',
              'Sin frenar tu operación',
            ],
            pantalla: 'consPlan',
          },
          {
            nombre: 'Todo cerrado antes de construir',
            texto:
              'Si seguís con nosotros, cada etapa arranca con su propuesta: qué incluye, qué no incluye y cuándo se entrega. La aprobás vos, por escrito, antes de que empecemos.',
            puntos: [
              'Alcance y plazo por escrito',
              'Qué entra y qué no, sin sorpresas',
              'El mismo equipo que hizo el diagnóstico',
            ],
            pantalla: 'consAlcance',
          },
          {
            nombre: 'Volvemos a medir',
            texto:
              'Un diagnóstico sirve si después se nota. Cuando cada etapa está funcionando, volvemos a medir los mismos indicadores del punto de partida. Así sabés qué cambió, con números.',
            puntos: [
              'Los mismos indicadores, antes y después',
              'Ajustamos lo que haga falta',
              'No desaparecemos al entregar',
            ],
            pantalla: 'consSeguimiento',
          },
        ],
      },
      pasos: {
        titulo: 'Primero entendemos. Después proponemos.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'La reunión', texto: 'Nos contás qué te preocupa y qué querés lograr. Es sin cargo y salís sabiendo por dónde empezar.' },
          { nombre: 'El relevamiento', texto: 'Entramos a tu empresa, seguimos el circuito de punta a punta y hablamos con cada sector.' },
          { nombre: 'La medición', texto: 'Tomamos tus datos y medimos cuánto tarda y cuánto cuesta cada cosa.' },
          { nombre: 'El plan', texto: 'Te presentamos qué automatizar, qué simplificar y qué dejar, por etapas y con fechas.' },
          { nombre: 'Lo construimos', texto: 'Si querés, el mismo equipo lo construye y lo pone en marcha, etapa por etapa.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿En qué se diferencia de una consultoría tradicional?',
          respuesta:
            'En tres cosas. Medimos con tus números, no solo con entrevistas. Te entregamos un plan con etapas y fechas, no una lista de recomendaciones. Y lo podemos construir nosotros: el que estudia es el que después responde.',
        },
        {
          pregunta: '¿Me van a recomendar su propio sistema?',
          respuesta:
            'Solo si te conviene. El diagnóstico dice qué automatizar, qué se resuelve ordenando sin tecnología y qué dejar como está. Y si lo que ya usás sirve, te lo decimos.',
        },
        {
          pregunta: '¿Estoy obligado a construir con ustedes después?',
          respuesta:
            'No. El plan es tuyo: lo podés llevar adelante con nosotros, con tu equipo o con quien elijas.',
        },
        {
          pregunta: '¿Qué recibo al final?',
          respuesta:
            'Un informe corto y concreto: el circuito de tu empresa, lo que cuesta hoy cada problema, qué hacer con cada proceso y el plan por etapas, con fechas. Te lo presentamos a vos y a tu equipo.',
        },
        {
          pregunta: '¿Cuánto tiempo lleva?',
          respuesta:
            'Depende del tamaño de tu operación y de cuántas áreas miremos. Antes de empezar tenés el plazo por escrito.',
        },
        {
          pregunta: '¿Tengo que frenar la operación?',
          respuesta:
            'No. Trabajamos al lado de tu equipo mientras opera, que es justamente lo que queremos ver.',
        },
        {
          pregunta: '¿Qué necesitan de mí?',
          respuesta:
            'Que nos abras la puerta: acceso a tus sistemas y a tus planillas para mirar los datos, y un rato de la gente de cada sector. Del resto nos ocupamos nosotros.',
        },
        {
          pregunta: '¿Y si ya tengo un sistema?',
          respuesta:
            'Mejor: hay datos para medir. Muchas veces el problema no es el sistema sino cómo se usa, o lo que quedó afuera, en planillas. Te decimos qué se puede aprovechar.',
        },
        {
          pregunta: '¿Mi empresa es muy chica para esto?',
          respuesta:
            'Si tenés pedidos, stock y gente que carga datos, hay algo para medir. El diagnóstico se ajusta al tamaño: en una empresa chica miramos el circuito completo; en una más grande, empezamos por el área que más duele.',
        },
        {
          pregunta: '¿Cómo sé si después funcionó?',
          respuesta:
            'Porque volvemos a medir. Los indicadores del punto de partida se miden de nuevo cuando cada etapa está funcionando, y los comparamos con vos.',
        },
        {
          pregunta: '¿Qué pasa con mis datos?',
          respuesta:
            'Son tuyos y son confidenciales. Los usamos solo para tu diagnóstico.',
        },
      ],
    },
    {
      slug: 'sistemas-de-gestion',
      nombre: 'Sistemas de gestión',
      resumen:
        'Ventas, stock, compras, facturación y tesorería en un solo sistema, armado y puesto en marcha por nosotros.',
      titular: 'Toda la empresa trabajando sobre la misma información.',
      texto:
        'Un solo sistema para vender, comprar, facturar y cobrar, con todos tus canales sobre el mismo stock. Lo armamos nosotros, pasamos tu historial y te lo dejamos funcionando. Sin límite de usuarios.',
      entregables: [
        'Todos tus canales sobre el mismo stock: local, tienda online, mayoristas y Mercado Libre',
        'Stock con ubicaciones, varios depósitos y aviso de reposición',
        'Compras, recepción y cuentas corrientes de proveedores',
        'Punto de venta con caja, turnos y arqueo',
        'Facturación por ARCA y todo listo para tu contador',
        'Cuentas corrientes y cobranzas con recordatorio por WhatsApp',
        'Tesorería: bancos, cajas, cheques y MercadoPago, con conciliación',
        'Tablero en el celular y asistente con inteligencia artificial',
        'Migración desde tu sistema actual, con el historial',
        'Sin límite de usuarios, de comprobantes ni de depósitos',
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
        'Mercado Libre',
        'Tienda online',
        'MercadoPago',
        'Cuentas corrientes',
        'Inteligencia artificial',
        'Sin límite de usuarios',
        'Migración con historial',
        'Lo armamos nosotros',
      ],
      // Condiciones de la oferta, no resultados. El "0 topes" es decisión de
      // Leo (4/12/2026): sin límite de usuarios, comprobantes ni depósitos, y no
      // se cobra por usuario. Cómo cambia el abono con el tamaño de la empresa
      // no está definido: no escribir "no cobramos por depósito".
      cifras: [
        { numero: '1', unidad: 'sistema', rotulo: 'Toda la empresa trabaja sobre la misma información.' },
        {
          numero: '8',
          unidad: 'áreas',
          rotulo: 'Canales, stock, compras, caja, facturación, cobranzas, tesorería y dirección, conectadas.',
        },
        { numero: '0', unidad: 'topes', rotulo: 'Sin límite de usuarios, de comprobantes ni de depósitos. No cobramos por usuario.' },
      ],
      // El producto completo, como lo definió Leo el 4/12/2026 ("lo que no
      // tengamos lo desarrollamos"). Qué está construido y qué no, función por
      // función, está en ValtusERP/reports/Valtus360_producto_2026-12.md.
      // Ocho tramos como máximo: es lo que contemplan las reglas del recorrido.
      // No se nombra a ninguna empresa que compita con un servicio nuestro
      // (pedido de Leo, 4/12/2026): ni otros sistemas de gestión ni otras
      // plataformas de tiendas. Mercado Libre y MercadoPago sí: son canales.
      recorrido: {
        titulo: 'Un sistema. Todas las áreas de tu empresa.',
        lista: [
          {
            nombre: 'Vendés en todos lados, con un solo stock',
            texto:
              'Local, tienda online, mayoristas y Mercado Libre venden sobre el mismo stock. Lo que se vendió en un canal no se vuelve a vender en otro.',
            puntos: [
              'Mercado Libre y tu tienda online: los pedidos entran solos',
              'Precios y stock al día en todos los canales',
              'Listas de precios por canal y por cliente',
            ],
            pantalla: 'gestionCanales',
          },
          {
            nombre: 'Stock que coincide con la realidad',
            texto:
              'Sabés qué tenés, dónde está y cuánto vale, sin salir a contar. Y el sistema te avisa qué reponer antes de que falte.',
            puntos: [
              'Ubicaciones, varios depósitos y transferencias',
              'Pedidos preparados con lector de código de barras',
              'Mínimos y sugerencia de reposición',
            ],
            pantalla: 'gestionStock',
          },
          {
            nombre: 'Comprás sin cargar nada dos veces',
            texto:
              'La orden de compra, la recepción de la mercadería y la cuenta del proveedor, en el mismo lugar. Le sacás una foto a la factura y la inteligencia artificial la carga por vos.',
            puntos: [
              'Órdenes de compra y recepción con lector',
              'Cuenta corriente de cada proveedor',
              'Facturas de proveedores cargadas con inteligencia artificial',
            ],
            pantalla: 'gestionCompras',
          },
          {
            nombre: 'Ventas y caja que cierran en el día',
            texto:
              'Punto de venta con caja, turnos y arqueo en cada local. Y los presupuestos y pedidos de tus vendedores, listos para facturar.',
            puntos: [
              'Punto de venta con caja y turnos',
              'Arqueo al cierre de cada turno',
              'Presupuestos, pedidos, cambios y devoluciones',
            ],
            pantalla: 'gestionVentas',
          },
          {
            nombre: 'Facturación por ARCA, sin doble carga',
            texto:
              'La factura sale del mismo pedido: nadie vuelve a tipear la venta. Y tu contador encuentra todo listo, sin perseguirte a fin de mes.',
            puntos: [
              'Facturas, notas de crédito, remitos y factura de crédito MiPyME',
              'Percepciones y retenciones',
              'Libros de IVA listos y un usuario para tu contador',
            ],
            pantalla: 'gestionFactura',
          },
          {
            nombre: 'Cobrás a tiempo',
            texto:
              'Cada cliente con su cuenta: qué compró, qué pagó y cuánto debe hoy. El sistema le recuerda la deuda por WhatsApp, con el saldo y cómo pagar.',
            puntos: [
              'Cuenta corriente por cliente',
              'Recordatorio automático de cobranza por WhatsApp',
              'La deuda de cada cliente y su atraso, a la vista',
            ],
            pantalla: 'gestionCuentas',
          },
          {
            nombre: 'Sabés dónde está la plata',
            texto:
              'Bancos, cajas, cheques y MercadoPago en un solo lugar. Subís el extracto del banco y el sistema lo concilia.',
            puntos: [
              'Bancos, cajas, cheques y MercadoPago',
              'Conciliación con el extracto del banco',
              'Lo que entra y lo que sale en las próximas semanas',
            ],
            pantalla: 'gestionTesoreria',
          },
          {
            nombre: 'Le preguntás y te contesta',
            texto:
              'Tu empresa en el celular: ventas, margen, caja y deuda, al día. Le preguntás lo que necesites al asistente, y él te avisa cuando algo se sale de lo normal.',
            puntos: [
              'Tablero del dueño en el celular',
              'Asistente con inteligencia artificial y avisos del día',
              'Permisos por rol, y cada movimiento con nombre y hora',
            ],
            pantalla: 'gestionAsistente',
          },
        ],
      },
      pasos: {
        titulo: 'Lo armamos nosotros. Vos lo recibís funcionando.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'Tu operación', texto: 'Relevamos cómo trabajás hoy, área por área, y te mostramos el sistema con tus propios productos.' },
          { nombre: 'Tus datos', texto: 'Pasamos clientes, productos, precios, saldos y el historial de tu sistema actual. No empezás de cero.' },
          { nombre: 'Tu equipo', texto: 'Capacitamos a cada persona en su puesto: el que vende, el que prepara y el que cobra.' },
          { nombre: 'Salida en vivo', texto: 'Tu empresa empieza a trabajar en el sistema, con nosotros al lado.' },
          { nombre: 'A tu lado', texto: 'El primer mes estamos encima. Después seguís con soporte por WhatsApp, atendido por personas.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿Reemplaza al sistema que uso hoy?',
          respuesta:
            'Sí. Ventas, stock, compras, facturación, caja y bancos pasan a un solo sistema, y dejás de saltar entre programas y planillas. Lo único que sigue afuera es la contabilidad formal y los sueldos, que los lleva tu estudio contable.',
        },
        {
          pregunta: '¿Cuántos usuarios puedo tener?',
          respuesta:
            'Los que necesites. No cobramos por usuario, y tampoco hay tope de comprobantes ni de depósitos: tu empresa crece y el sistema la acompaña.',
        },
        {
          pregunta: '¿Qué pasa con la información de mi sistema actual?',
          respuesta:
            'La pasamos nosotros: clientes, productos, precios, saldos de las cuentas corrientes y el historial. El primer día ya trabajás con tus datos.',
        },
        {
          pregunta: '¿Quién lo configura y capacita a mi equipo?',
          respuesta:
            'Nosotros. La puesta en marcha incluye el relevamiento, la carga de tus datos, la capacitación de cada puesto y el acompañamiento del primer mes. No hay cursos ni horas que se cobren aparte.',
        },
        {
          pregunta: '¿Se conecta con Mercado Libre y con mi tienda online?',
          respuesta:
            'Sí. Los pedidos entran solos, el stock y los precios se actualizan en todos los canales y la factura sale automática. Si ya tenés tienda online, la conectamos; y si querés una propia, la hacemos nosotros.',
        },
        {
          pregunta: '¿Y mi contador?',
          respuesta:
            'Tiene su propio usuario, sin cargo, y encuentra todo listo: libros de IVA de ventas y de compras, percepciones y retenciones. Sigue trabajando con su sistema y no te pide nada a fin de mes.',
        },
        {
          pregunta: '¿Qué hace la inteligencia artificial?',
          respuesta:
            'Trabajo concreto: carga las facturas de tus proveedores desde una foto, le recuerda la deuda a tus clientes, te avisa cuando algo se sale de lo normal y contesta lo que le preguntes sobre tu empresa.',
        },
        {
          pregunta: '¿Sirve para varios locales y depósitos?',
          respuesta:
            'Sí. Cada local con su caja, cada depósito con su stock y las transferencias entre ellos, todo en la misma base y sin tope de depósitos.',
        },
        {
          pregunta: '¿Cuánto tarda la puesta en marcha?',
          respuesta:
            'Depende del tamaño de tu operación. Antes de empezar tenés las etapas y la fecha por escrito.',
        },
        {
          pregunta: '¿Puedo verlo antes de decidir?',
          respuesta:
            'Sí. Te lo mostramos funcionando con productos tuyos: ves tu propia operación en el sistema, no una demostración genérica.',
        },
        {
          pregunta: '¿Y si un día me quiero ir?',
          respuesta: 'Te vas. No hay permanencia y tus datos se exportan cuando quieras.',
        },
      ],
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
        'Agentes de inteligencia artificial que atienden, venden y cobran por WhatsApp, Instagram y Mercado Libre, con los datos reales de tu empresa.',
      titular: 'Agentes de IA que atienden, venden y cobran por vos.',
      texto:
        'Atienden por WhatsApp, Instagram y Mercado Libre a toda hora, con tu stock y tus precios reales. Arman el pedido, cobran con MercadoPago y dejan la venta registrada. Los conectamos y los entrenamos nosotros.',
      entregables: [
        'Una sola bandeja para WhatsApp, Instagram, Messenger, Mercado Libre y el chat de tu web',
        'Agentes que atienden a toda hora con tu stock y tus precios',
        'El pedido, el cobro con MercadoPago y la factura, hechos adentro del chat',
        'La lista de precios y la cuenta corriente de cada cliente, a la vista del agente',
        'Banco de pruebas y registro de todo lo que hace el agente',
        'Embudo comercial con dueño, fecha y próximo paso',
        'Campañas y plantillas, con el costo de Meta a la vista',
        'Cada venta vuelve a Meta y a Google, para afinar la publicidad',
        'Usuarios sin límite: todo tu equipo adentro',
      ],
      plataforma: 'crm',
      tituloSeo: 'CRM con inteligencia artificial para WhatsApp e Instagram',
      boton: 'Quiero mi agente',
      whatsapp: 'Hola Valtus, quiero un agente de inteligencia artificial para atender y vender.',
      // La prueba del servicio es hablar con nuestro propio agente (decisión de
      // Leo, 4/12/2026), no una prueba gratis.
      prueba: {
        pregunta: '¿Puedo probarlo antes de contratar?',
        respuesta:
          'Sí, ahora mismo. El chat de esta web lo atiende nuestro propio agente de inteligencia artificial: tocá «Hablá con un asesor», preguntale lo que quieras y mirá cómo responde y cómo te deja pedida una reunión. El tuyo va a saber de tu negocio lo que este sabe del nuestro.',
      },
      cinta: [
        'WhatsApp oficial',
        'Instagram',
        'Messenger',
        'Mercado Libre',
        'El chat de tu web',
        'Atiende a toda hora',
        'Con tu stock y tus precios',
        'Arma el pedido',
        'Cobra con MercadoPago',
        'Agenda turnos',
        'Entiende audios y fotos',
        'Pasa a una persona',
        'Embudo de ventas',
        'Campañas',
        'Usuarios sin límite',
        'Lo entrenamos nosotros',
      ],
      // Condiciones de la oferta, no resultados. Aprobadas por Leo el 4/12/2026
      // (ValtusERP/reports/ValtusCRM_producto_2026-12.md, sección 10).
      // Cómo se cobra NO se publica (Leo, 4/12/2026): ni el precio ni el esquema
      // de planes y paquetes de conversaciones. Sí se puede decir que es en
      // pesos y que no se cobra por usuario.
      cifras: [
        { numero: '24', unidad: 'horas', rotulo: 'Tu agente atiende, cotiza y vende todos los días, también con el local cerrado.' },
        { numero: '1', unidad: 'bandeja', rotulo: 'WhatsApp, Instagram, Messenger, Mercado Libre y el chat de tu web, con todo tu equipo adentro.' },
        { numero: '0', unidad: 'sorpresas', rotulo: 'En pesos y con usuarios sin límite. Tu consumo y lo que cobra Meta, siempre a la vista.' },
      ],
      // El producto completo. Qué tiene la pantalla hecha y qué falta construir
      // está en el informe. No se nombra a ningún competidor. Mercado Libre y
      // MercadoPago sí (decisión de Leo, 4/12/2026): son un canal y un medio de pago.
      recorrido: {
        titulo: 'Un agente que deja la venta hecha.',
        lista: [
          {
            nombre: 'Todos tus canales en una sola bandeja',
            texto:
              'WhatsApp, Instagram, Messenger, Mercado Libre y el chat de tu web llegan al mismo lugar. El agente atiende lo que puede resolver solo y tu equipo recibe lo que necesita una persona.',
            puntos: [
              'WhatsApp por la conexión oficial: tu número no corre riesgo',
              'Las preguntas de Mercado Libre, contestadas al momento',
              'Varios números y sucursales, con todo el equipo adentro',
            ],
            pantalla: 'crmBandeja',
          },
          {
            nombre: 'Atiende a toda hora, con tus datos',
            texto:
              'No responde de una lista de preguntas frecuentes. Ve tu catálogo, tu stock y tus precios, y contesta lo que el cliente quiere saber: si hay, cuánto sale y cuándo llega.',
            puntos: [
              'Stock y precios reales, al momento',
              'Entiende audios y fotos',
              'Recomienda productos y agenda turnos',
            ],
            pantalla: 'crmAgente',
          },
          {
            nombre: 'Cierra la venta adentro del chat',
            texto:
              'Arma el pedido y manda el link de MercadoPago. Cuando el pago entra de verdad, reserva el stock, registra el cobro y envía la factura. Vos te enterás cuando la venta ya está hecha.',
            puntos: [
              'Pedido y link de pago en la misma conversación',
              'El pago lo confirma MercadoPago, no una captura de pantalla',
              'Recupera carritos y avisa cuándo toca reponer',
            ],
            pantalla: 'crmVenta',
          },
          {
            nombre: 'Sabe quién es cada cliente',
            texto:
              'A tu mayorista le cotiza con su lista de precios, mira cuánto debe y cuánto crédito le queda. Y te dice a quién conviene escribirle hoy, y por qué.',
            puntos: [
              'Lista de precios y cuenta corriente de cada cliente',
              'Temperatura del cliente, con las razones a la vista',
              'Una sola ficha con el historial de todos los canales',
            ],
            pantalla: 'crmFicha',
          },
          {
            nombre: 'Lo probás antes de encenderlo',
            texto:
              'Antes de atender a un solo cliente, el agente pasa por un banco de pruebas con las preguntas de tu negocio. Y después ves todo lo que hizo, escrito en claro.',
            puntos: [
              'Banco de pruebas: no se enciende sin aprobar',
              'Registro de cada cosa que hizo y por qué',
              'Si no sabe, pasa a una persona con el resumen',
            ],
            pantalla: 'crmPruebas',
          },
          {
            nombre: 'Ningún cliente se enfría',
            texto:
              'Cada conversación tiene su etapa, su dueño y su próximo paso. El presupuesto que quedó sin respuesta recibe su recordatorio solo.',
            puntos: [
              'Embudo con dueño, fecha y próximo paso',
              'Seguimientos automáticos',
              'Tablero del supervisor: tiempos de respuesta y resultados',
            ],
            pantalla: 'crmEmbudo',
          },
          {
            nombre: 'Campañas sin facturas sorpresa',
            texto:
              'La inteligencia artificial redacta el mensaje, lo mandamos a aprobar y antes de enviarlo ves a cuántos llega y cuánto va a cobrar Meta.',
            puntos: [
              'Plantillas redactadas con inteligencia artificial',
              'El costo de cada envío, antes de enviar',
              'Medidor de lo que cobra Meta, con alertas',
            ],
            pantalla: 'crmCampana',
          },
          {
            nombre: 'Sabés qué anuncio vende',
            texto:
              'Cada conversación sabe de qué anuncio llegó y cada venta cobrada vuelve a Meta y a Google. Dejás de pagar por clics y empezás a pagar por ventas.',
            puntos: [
              'De qué anuncio llegó cada cliente',
              'La venta cobrada vuelve a Meta y a Google',
              'Qué te preguntan y por qué no compran, analizado',
            ],
            pantalla: 'crmOrigen',
          },
        ],
      },
      pasos: {
        titulo: 'Lo conectamos y lo entrenamos nosotros.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'Tus canales', texto: 'Conectamos WhatsApp por la vía oficial, Instagram, Facebook, Mercado Libre y tu MercadoPago. Los trámites los hacemos nosotros.' },
          { nombre: 'Tu negocio', texto: 'Le enseñamos tu catálogo, tus precios, tus preguntas frecuentes y la forma de hablar de tu marca.' },
          { nombre: 'Lo probás', texto: 'Le hacés las preguntas que te hacen tus clientes. No se enciende hasta que lo aprobás.' },
          { nombre: 'Se enciende', texto: 'Empieza a atender. Tu equipo recibe las conversaciones que necesitan una persona, con el resumen hecho.' },
          { nombre: 'Lo afinamos', texto: 'Revisamos con vos lo que respondió y lo mejoramos. Soporte por WhatsApp, atendido por personas.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿En qué se diferencia de un chatbot?',
          respuesta:
            'Un chatbot responde preguntas frecuentes de una lista. Este agente ve tu stock y tus precios, arma el pedido, cobra con MercadoPago y deja la venta registrada. Cuando dice "lo tengo", lo tiene.',
        },
        {
          pregunta: '¿Reemplaza a mis vendedores?',
          respuesta:
            'No. Les saca de encima la consulta repetida y la venta simple, y les pasa lo que necesita una persona con el cliente ya calificado y el resumen hecho. Tu equipo vende más, no menos.',
        },
        {
          pregunta: '¿Puede contestar algo incorrecto?',
          respuesta:
            'Trabaja con un alcance definido y con tus datos, no inventa. Antes de encenderlo pasa por un banco de pruebas que aprobás vos, cuando no sabe le pasa la conversación a una persona, y todo lo que hace queda registrado.',
        },
        {
          pregunta: '¿Necesito tener un sistema de gestión de ustedes?',
          respuesta:
            'No. Funciona con tu catálogo o con tu tienda online. Si además tenés nuestro sistema de gestión, el agente ve el stock de cada depósito, la lista de precios y la cuenta corriente de cada cliente, y deja hechos el pedido y la factura.',
        },
        {
          pregunta: '¿Por qué canales atiende?',
          respuesta:
            'WhatsApp, Instagram, Messenger, Mercado Libre y el chat de tu web, todos en la misma bandeja. WhatsApp se conecta por la vía oficial, no por código QR: tu número no corre riesgo de bloqueo.',
        },
        {
          pregunta: '¿Cuántos usuarios puedo tener?',
          respuesta:
            'Los que necesites. No cobramos por usuario: todo tu equipo entra sin pagar de más.',
        },
        {
          pregunta: '¿Cómo sabe el agente que el cliente pagó?',
          respuesta:
            'Se conecta a tu MercadoPago y espera la confirmación del pago. No se guía por una captura de pantalla: recién cuando la plata entró reserva el stock, registra el cobro y manda la factura.',
        },
        {
          pregunta: '¿WhatsApp se paga aparte?',
          respuesta:
            'Los mensajes de WhatsApp los cobra Meta y se los pagás directo, sin recargo nuestro. En tu tablero ves el consumo del mes y recibís un aviso antes de que suba.',
        },
        {
          pregunta: '¿Sirve si vendo servicios y no productos?',
          respuesta:
            'Sí. El agente agenda, cambia y cancela turnos, recuerda la cita al cliente y contesta las preguntas de siempre sobre tus servicios.',
        },
        {
          pregunta: '¿Quién lo configura?',
          respuesta:
            'Nosotros. Damos de alta tus canales, le enseñamos tu negocio al agente, armamos las plantillas y lo probamos con vos antes de encenderlo.',
        },
        {
          pregunta: '¿Qué tiene que ver con mi publicidad?',
          respuesta:
            'Cada venta que empezó en un anuncio vuelve a Meta y a Google. Esas plataformas aprenden a quién mostrarle tu publicidad, y vos ves qué anuncio vende de verdad.',
        },
        {
          pregunta: '¿Y si un día me quiero ir?',
          respuesta: 'Te vas. No hay permanencia, y tus contactos y tus conversaciones se exportan cuando quieras.',
        },
      ],
    },
    {
      slug: 'marketing-digital',
      nombre: 'Marketing digital',
      resumen:
        'Publicidad en Meta, Google y Mercado Libre medida contra lo que facturaste y lo que te quedó, no contra los clics.',
      titular: 'Marketing que se mide contra lo que facturás.',
      texto:
        'Una agencia ve tus anuncios. Nosotros vemos también tus ventas, tu stock y tu margen, porque hacemos tu sistema y tu tienda. Por eso medimos contra lo que facturaste y lo que te quedó, y no contra los clics.',
      // Los cuatro primeros son los que se ven en la portada.
      entregables: [
        'Campañas en Meta, Google, Mercado Libre y TikTok',
        'Tablero al día: lo invertido, lo vendido y lo que te quedó',
        'Revisión de tu tienda antes de invertir en traerle gente',
        'Las cuentas publicitarias, a tu nombre',
        'Tus ventas reales conectadas con Meta y Google, también las del local y las de WhatsApp',
        'Anuncios al día con tu stock y tu margen',
        'Anuncios puestos a prueba: la inversión va al que vende',
        'Campañas a tu propia base por WhatsApp y correo, para que vuelvan a comprar',
        'Posicionamiento en Google, en el mapa y en las respuestas de inteligencia artificial',
        'Tus redes, con la misma voz que tus anuncios',
        'Plan mensual por escrito',
      ],
      tituloSeo: 'Marketing digital medido en ventas: Meta, Google y Mercado Libre',
      boton: 'Quiero vender más',
      whatsapp: 'Hola Valtus, quiero hacer publicidad que se mida en ventas.',
      cinta: [
        'Meta',
        'Google',
        'Instagram',
        'Mercado Libre',
        'TikTok',
        'Ventas, no clics',
        'Medido contra tu facturación',
        'Tu margen a la vista',
        'La venta vuelve a las plataformas',
        'Anuncios al día con tu stock',
        'Anuncios a prueba',
        'WhatsApp y correo',
        'Clientes que vuelven',
        'El mapa de Google',
        'Respuestas de IA',
        'Las cuentas son tuyas',
        'Plan por escrito',
      ],
      // Condiciones de la oferta, no resultados. Aprobadas por Leo el 7/12/2026
      // (ValtusERP/reports/ValtusMKT_producto_2026-12.md, sección 10).
      // NO se publica (Leo, 7/12/2026): cómo se cobra, la permanencia ni un
      // mínimo de inversión; es letra chica que se habla con cada cliente.
      // Tampoco se promete producir contenido (fotos, videos, piezas): si un
      // cliente lo pide, se terceriza. Redes sí.
      cifras: [
        { numero: '1', unidad: 'tablero', rotulo: 'Lo invertido, lo vendido y lo que te quedó, al día. Sin esperar el informe de fin de mes.' },
        { numero: '100', unidad: '%', rotulo: 'Tuyo. Las cuentas publicitarias, los públicos y los datos quedan a tu nombre.' },
        { numero: '0', unidad: 'intermediarios', rotulo: 'Lo que invertís en publicidad va directo a Meta y a Google. No pasa por nosotros.' },
      ],
      // El producto completo. Qué está hecho y qué falta armar está en el
      // informe. No se nombra a ningún competidor ni se promete un resultado.
      recorrido: {
        titulo: 'Publicidad que sabe lo que vendiste.',
        lista: [
          {
            nombre: 'Medimos contra lo que te queda',
            texto:
              'No te mostramos clics ni «me gusta». Cruzamos lo que invertiste con lo que facturaste y con lo que costó la mercadería, y ves cuánto te quedó de verdad.',
            puntos: [
              'Lo invertido, lo vendido y lo que te quedó',
              'Cuánto costó conseguir cada venta',
              'Al día, sin esperar el informe de fin de mes',
            ],
            pantalla: 'mktResultado',
          },
          {
            nombre: 'Primero revisamos tu tienda',
            texto:
              'Traer gente a una tienda que no convierte es plata tirada. Antes de invertir miramos dónde se te va la venta y lo arreglamos.',
            puntos: [
              'Dónde abandona el que entra a tu tienda',
              'Velocidad, envíos, cuotas y medios de pago',
              'Lo que hay que arreglar, antes del primer anuncio',
            ],
            pantalla: 'mktDiagnostico',
          },
          {
            nombre: 'Meta y Google aprenden de tus ventas',
            texto:
              'La medición de siempre solo ve las ventas de la web, y no todas. Nosotros conectamos tus ventas reales: las de la tienda, las de WhatsApp y las del local. Así las plataformas aprenden a mostrarle tu anuncio a la gente que compra, no a la que solo mira.',
            puntos: [
              'También las ventas del local y las de WhatsApp',
              'Cada venta, con su importe',
              'No depende de lo que alcance a ver el navegador',
            ],
            pantalla: 'mktSenal',
          },
          {
            nombre: 'Se anuncia lo que hay y lo que deja',
            texto:
              'Una agencia no sabe qué te queda en el depósito ni cuánto te deja cada producto. Nosotros sí: lo que se agota se pausa solo, y la inversión va a lo que más te deja.',
            puntos: [
              'Sin stock, el anuncio se pausa solo',
              'Vuelve a salir cuando reponés',
              'Más inversión donde hay más margen',
            ],
            pantalla: 'mktCatalogo',
          },
          {
            nombre: 'Gana el anuncio que vende',
            texto:
              'No discutimos qué anuncio gusta más ni cuál junta más «me gusta». Ponemos varios a competir, y la inversión va al que consigue ventas más baratas.',
            puntos: [
              'Varios anuncios compitiendo a la vez',
              'Se decide con ventas, no con «me gusta»',
              'El que no vende se apaga',
            ],
            pantalla: 'mktCreativos',
          },
          {
            nombre: 'Nadie espera una respuesta',
            texto:
              'Un anuncio que trae una consulta y nadie la contesta es plata perdida. Con nuestro agente de inteligencia artificial, el que escribe a las diez de la noche recibe respuesta en el momento y puede pagar ahí mismo.',
            puntos: [
              'Respuesta al momento, a toda hora',
              'El pedido y el cobro, adentro del chat',
              'Sabés qué anuncio trajo cada venta',
            ],
            pantalla: 'mktRespuesta',
          },
          {
            nombre: 'Tus clientes vuelven a comprar',
            texto:
              'El cliente más barato es el que ya te compró. Lo habitual es mandarle un correo; nosotros también le escribimos por WhatsApp, en el momento justo. Y ves cuánto vendiste sin pagar un anuncio.',
            puntos: [
              'Al que hace tiempo no compra',
              'Al que dejó el carrito sin terminar',
              'Por WhatsApp y por correo, a tu propia base',
            ],
            pantalla: 'mktRecompra',
          },
          {
            nombre: 'Te encuentran cuando te buscan',
            texto:
              'Trabajamos tu sitio y tu ficha de Google para que aparezcas cuando buscan lo que vendés: en los resultados, en el mapa y en las respuestas de la inteligencia artificial.',
            puntos: [
              'Posicionamiento en Google, todos los meses',
              'Tu local en el mapa, con reseñas y horarios',
              'Tu marca en las respuestas de la inteligencia artificial',
            ],
            pantalla: 'mktBusqueda',
          },
        ],
      },
      pasos: {
        titulo: 'Primero el diagnóstico. Después la inversión.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'El diagnóstico', texto: 'Miramos tu tienda, tus números y tus cuentas publicitarias. Te decimos qué hay que arreglar antes de invertir.' },
          { nombre: 'La medición', texto: 'Conectamos tus ventas con Meta y Google y armamos tu tablero. Desde el primer día se mide contra tu facturación.' },
          { nombre: 'El plan', texto: 'Por escrito: qué se va a hacer este mes, con cuánta inversión y qué vamos a medir.' },
          { nombre: 'Las campañas', texto: 'Salen los anuncios y empiezan las pruebas. Lo que no vende se apaga.' },
          { nombre: 'La revisión', texto: 'Todos los meses nos sentamos con vos, con los números contra tu facturación, y armamos el plan siguiente.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿En qué se diferencian de una agencia de marketing?',
          respuesta:
            'Una agencia ve tus anuncios y te manda un informe con clics, alcance y «me gusta». Nosotros vemos también tus ventas, tu stock y tu margen, porque hacemos tu sistema, tu tienda y tu atención. Por eso podemos medir contra lo que te quedó, pausar lo que no tiene stock y contestarle en el momento al que escribe.',
        },
        {
          pregunta: '¿Necesito tener un sistema de ustedes?',
          respuesta:
            'No, se contrata solo y trabajamos con la tienda que tengas. Si además tenés nuestro sistema de gestión o nuestra tienda, las ventas, el stock y el margen llegan solos a la medición, sin cargar nada a mano.',
        },
        {
          pregunta: '¿La inversión en publicidad la pago aparte?',
          respuesta:
            'Sí. Lo que invertís va directo a Meta, a Google o a Mercado Libre, con tu medio de pago. No pasa por nosotros.',
        },
        {
          pregunta: '¿De quién son las cuentas publicitarias?',
          respuesta:
            'Tuyas. Las cuentas, los públicos y el historial quedan a tu nombre desde el primer día, y los podés ver cuando quieras. Si ya las tenés, trabajamos sobre las tuyas.',
        },
        {
          pregunta: '¿Cuánto tengo que invertir en publicidad?',
          respuesta:
            'Lo definimos con vos en el diagnóstico, según tu margen y lo que querés lograr. Antes de empezar sabés cuánto vas a invertir y en qué.',
        },
        {
          pregunta: '¿En cuánto tiempo se ven resultados?',
          respuesta:
            'Depende de tu rubro y de cómo esté tu tienda hoy, y no te vamos a prometer un número. Lo que sí ves desde el primer mes es en qué se fue cada peso y qué vendió.',
        },
        {
          pregunta: 'Tengo tienda y no vende. ¿Es un problema de publicidad?',
          respuesta:
            'Puede ser que no entre gente o puede ser la tienda. Lo miramos antes de proponerte invertir: traer visitas a una tienda que no convierte es plata tirada.',
        },
        {
          pregunta: 'Ya hago publicidad y no sé si funciona. ¿Qué hago?',
          respuesta:
            'Empezamos por ahí. En el diagnóstico revisamos tus cuentas publicitarias y tus números, y te mostramos qué vendió de verdad cada peso que invertiste. Con eso a la vista, decidís.',
        },
        {
          pregunta: '¿También manejan las redes?',
          respuesta:
            'Sí. Llevamos tus redes con la misma voz que tus anuncios, para que tu marca diga lo mismo en todos lados.',
        },
        {
          pregunta: '¿Hacen publicidad en Mercado Libre?',
          respuesta:
            'Sí. Si vendés ahí, manejamos tu publicidad adentro de Mercado Libre y la medimos igual que el resto: contra lo que vendiste y lo que te quedó.',
        },
        {
          pregunta: '¿Cada cuánto veo los resultados?',
          respuesta:
            'Cuando quieras: el tablero está al día. Y una vez por mes lo revisamos juntos y definimos el plan del mes siguiente.',
        },
      ],
    },
    {
      slug: 'visibilidad-en-tiempo-real',
      nombre: 'Dashboards',
      resumen:
        'Ventas, stock, caja, cobranzas y reparto en una sola pantalla que se actualiza sola, te avisa por WhatsApp y te contesta lo que le preguntes.',
      titular: 'Enterate hoy, no en el informe del mes que viene.',
      texto:
        'Los reportes de tu sistema muestran un sistema por vez, y un tablero común hay que acordarse de abrirlo. El nuestro junta todo tu negocio en una pantalla, se actualiza solo y te avisa por WhatsApp cuando algo se sale de lo normal.',
      // Los cuatro primeros son los que se ven en la portada.
      entregables: [
        'Ventas, stock, caja, cobranzas y reparto en una sola pantalla',
        'Avisos en tu WhatsApp cuando algo se sale de lo normal',
        'Preguntas en castellano, contestadas con tus números',
        'Datos que llegan solos, sin planillas ni cargas a mano',
        'El resumen del día, en tu WhatsApp',
        'Rentabilidad por producto, sucursal y canal',
        'Proyección de caja con lo que entra y lo que sale',
        'Una vista para cada rol: dueño, sucursal, depósito',
        'Seguimiento en vivo de unidades y entregas',
        'Sensores y cámaras, en el mismo tablero',
      ],
      tituloSeo: 'Dashboards y tableros de control en vivo para empresas',
      boton: 'Quiero mi tablero',
      whatsapp: 'Hola Valtus, quiero ver mi empresa en un tablero.',
      cinta: [
        'Ventas',
        'Stock',
        'Caja',
        'Cobranzas',
        'Reparto',
        'En vivo',
        'En tu celular',
        'Avisos por WhatsApp',
        'Resumen diario',
        'Preguntale',
        'Rentabilidad',
        'Proyección de caja',
        'Sin planillas',
        'Todas tus sucursales',
        'Sensores y cámaras',
        'Lo armamos nosotros',
      ],
      // Condiciones de la oferta, no resultados. No se publica cómo se cobra,
      // la permanencia ni mínimos, ni "usuarios sin límite", ni a qué hora
      // llega el resumen (Leo, 7/12/2026). Los drones no se nombran en ninguna
      // parte de la web: son un proyecto a futuro. Las aplicaciones de terceros
      // se conectan "siempre que lo permitan"; se nombran las que ya sabemos.
      cifras: [
        { numero: '1', unidad: 'pantalla', rotulo: 'Ventas, stock, caja, cobranzas y reparto de todas tus sucursales, en el mismo lugar.' },
        { numero: '0', unidad: 'planillas', rotulo: 'Los datos llegan solos desde tus sistemas. Nadie exporta, copia ni pega.' },
        { numero: '10', unidad: 'segundos', rotulo: 'Lo que tardás en saber cómo viene el día. Y si algo se sale de lo normal, te llega un aviso al WhatsApp.' },
      ],
      // El producto completo. Qué está hecho y qué falta armar está en el
      // informe (ValtusERP/reports/ValtusDashboards_producto_2026-12.md).
      recorrido: {
        titulo: 'Un tablero que te avisa, te contesta y se adelanta.',
        lista: [
          {
            nombre: 'Tu empresa en una pantalla',
            texto:
              'Ventas, caja, stock, cobranzas y entregas de todas tus sucursales, con un semáforo por área. Abrís el celular y en diez segundos sabés cómo viene el día.',
            puntos: [
              'Todas las sucursales y los canales, juntos',
              'En el celular, en la computadora o en una pantalla del local',
              'Cada rol ve lo suyo: dueño, sucursal, depósito',
            ],
            pantalla: 'dashHoy',
          },
          {
            nombre: 'Se alimenta solo y los números coinciden',
            texto:
              'El problema de casi todos los tableros es de dónde sacan los datos: una planilla que alguien actualiza cuando puede. Nosotros conectamos las aplicaciones que usás, siempre que permitan sacar sus datos, y antes de mostrarte un gráfico comprobamos con vos que los números coinciden. Si el sistema de gestión es el nuestro, ya viene conectado.',
            puntos: [
              'Ya conectamos Mercado Libre, MercadoPago, Meta y Google',
              'También tu tienda online y tus planillas',
              'El mismo número en la caja, en tu sistema y en el tablero',
            ],
            pantalla: 'dashFuentes',
          },
          {
            nombre: 'Te avisa antes de que vayas a mirar',
            texto:
              'Un tablero que hay que acordarse de abrir termina sin que nadie lo mire. El tuyo te escribe por WhatsApp: el resumen del día y un aviso cuando algo se sale de lo normal.',
            puntos: [
              'El resumen del día, sin abrir nada',
              'Avisos de stock, caja, ventas y cobranzas',
              'Vos elegís qué te avisa, y a quién',
            ],
            pantalla: 'dashAviso',
          },
          {
            nombre: 'Le preguntás como a un gerente',
            texto:
              'No dependés de quien sabe armar el informe ni esperás a que tenga tiempo. Escribís la pregunta en castellano y te contesta con el número y el gráfico, sobre todo tu negocio y no sobre un solo sistema.',
            puntos: [
              'Preguntas en castellano, sin fórmulas',
              'Responde con tus datos, no con generalidades',
              'Te propone la pregunta siguiente',
            ],
            pantalla: 'dashPregunta',
          },
          {
            nombre: 'Sabés qué te deja plata',
            texto:
              'Vender mucho no es ganar mucho. Ves el margen de cada producto, cada sucursal y cada canal, y encontrás lo que se vende bien y deja poco.',
            puntos: [
              'Margen por producto, sucursal y canal',
              'Lo que más se vende contra lo que más deja',
              'Con tus costos reales, al día',
            ],
            pantalla: 'dashRentabilidad',
          },
          {
            nombre: 'Ves lo que viene',
            texto:
              'Con los cheques, las cuentas a cobrar y los pagos que ya están cargados, el tablero proyecta tu caja. El faltante lo ves con semanas de anticipación, no el día que hay que pagar.',
            puntos: [
              'Proyección de caja de los próximos 30 días',
              'Qué producto se va a agotar, y cuándo',
              'Las cobranzas que vencen esta semana',
            ],
            pantalla: 'dashPronostico',
          },
          {
            nombre: 'La calle, en vivo',
            texto:
              'Dónde está cada unidad, qué entrega viene demorada y cuál no se pudo hacer. Sin llamar a nadie para preguntar.',
            puntos: [
              'Cada unidad y cada entrega, en el mapa',
              'Aviso cuando una entrega se demora',
              'El cliente recibe el estado de su pedido',
            ],
            pantalla: 'dashReparto',
          },
          {
            nombre: 'También lo que ningún sistema registra',
            texto:
              'Hay cosas que no pasan por una caja ni por un escáner. Las sumamos con sensores y cámaras, y llegan al mismo tablero.',
            puntos: [
              'Temperatura, puertas y consumo, con sensores',
              'Cámaras que cuentan gente, filas y movimientos',
              'Un aviso cuando algo se sale de lo normal',
            ],
            pantalla: 'dashSensores',
          },
        ],
      },
      pasos: {
        titulo: 'Lo armamos con tus números, no con un ejemplo.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'Tus preguntas', texto: 'Empezamos por lo que necesitás saber para decidir, no por los gráficos: qué mirás todos los días y de qué te enterás tarde.' },
          { nombre: 'Tus datos', texto: 'Conectamos las aplicaciones que usás y tus planillas, y revisamos con vos que los números coincidan.' },
          { nombre: 'Tu tablero', texto: 'Lo armamos con tus datos reales y lo ajustamos hasta que lo que ves sea lo que usás.' },
          { nombre: 'Tus avisos', texto: 'Definimos qué te avisa, a quién y por dónde. Y sale el primer resumen.' },
          { nombre: 'Lo afinamos', texto: 'Tu negocio cambia y el tablero también. Lo revisamos con vos y lo vamos mejorando.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿En qué se diferencia de los reportes que ya trae mi sistema?',
          respuesta:
            'Un reporte muestra un sistema por vez y hay que ir a buscarlo. El tablero junta todos, se actualiza solo, te avisa cuando algo se sale de lo normal y te contesta lo que le preguntes.',
        },
        {
          pregunta: 'Ya tengo un tablero y nadie lo mira. ¿Por qué este sería distinto?',
          respuesta:
            'Porque no hay que abrirlo: el resumen del día llega a tu WhatsApp y los avisos llegan cuando pasa algo. Y porque lo armamos a partir de las decisiones que tomás, no de los gráficos que se pueden hacer.',
        },
        {
          pregunta: '¿Necesito tener un sistema de ustedes?',
          respuesta:
            'No. Conectamos las aplicaciones que ya usás, siempre que permitan sacar sus datos. Ya trabajamos con Mercado Libre, MercadoPago, Meta y Google, y sumamos tus planillas. Si además tenés nuestro sistema de gestión, el tablero ya viene conectado y los datos están al momento.',
        },
        {
          pregunta: '¿Y si mi sistema no deja sacar los datos?',
          respuesta:
            'Te lo decimos antes de empezar. En el primer paso revisamos qué se puede conectar y qué no, y vemos con vos cómo resolverlo.',
        },
        {
          pregunta: '¿Y si hoy mis datos están desordenados?',
          respuesta:
            'Es lo más común, y es parte del trabajo. Antes de armar el tablero ordenamos de dónde sale cada número, para que confíes en lo que ves.',
        },
        {
          pregunta: '¿Cada cuánto se actualizan los datos?',
          respuesta:
            'Depende de la fuente. Con nuestro sistema, al momento. Con otros, tan seguido como lo permita cada uno. En el tablero siempre ves de cuándo es cada dato.',
        },
        {
          pregunta: '¿Lo puedo ver en el celular?',
          respuesta:
            'Sí, está pensado para abrirlo en el teléfono. Y el resumen del día y los avisos te llegan por WhatsApp, sin abrir nada.',
        },
        {
          pregunta: '¿Quién ve qué?',
          respuesta:
            'Cada persona ve lo que le corresponde: el dueño, todo; el encargado, su sucursal; el depósito, sus pedidos. Los permisos los definís vos.',
        },
        {
          pregunta: '¿Tengo que saber de planillas o de informes?',
          respuesta:
            'No. El tablero lo armamos nosotros, y lo que quieras saber se lo preguntás escribiendo, en castellano.',
        },
        {
          pregunta: '¿Puedo pedir cambios después?',
          respuesta:
            'Sí. El tablero se ajusta cuando tu negocio cambia: un indicador nuevo, una sucursal más, otro aviso.',
        },
        {
          pregunta: '¿Hacen seguimiento de flota y de entregas?',
          respuesta:
            'Sí. Ves cada unidad y cada entrega en el mapa, con un aviso cuando algo se demora.',
        },
        {
          pregunta: '¿Y sensores o cámaras?',
          respuesta:
            'Sí, cuando la operación lo necesita: la temperatura de una cámara de frío, la gente en un local, un portón que quedó abierto. Lo diseñamos a medida y llega al mismo tablero.',
        },
        {
          pregunta: '¿De quién son los datos?',
          respuesta: 'Tuyos. Los podés exportar cuando quieras.',
        },
      ],
    },
    {
      slug: 'desarrollo-a-medida',
      nombre: 'Apps y desarrollo a medida',
      resumen:
        'Diseñamos y construimos la app o el sistema que tu operación necesita y no existe: para tus clientes, tus vendedores, tu reparto o tu depósito, conectada a tu stock, tus pedidos y tu caja.',
      titular: 'Si no existe, lo construimos. Conectado a tu negocio.',
      texto:
        'Una app suelta es una isla: hay que cargarle los datos a mano y al mes nadie la abre. Las nuestras nacen conectadas a tu stock, tus pedidos y tu caja, las probás en tu celular antes de que se construyan y se publican a nombre de tu empresa. Y medimos si se usan.',
      // Los cuatro primeros son los que se ven en la portada.
      entregables: [
        'Apps para Android y iPhone, con un solo desarrollo',
        'Conectadas a tu stock, tus pedidos y tu caja reales',
        'La probás en tu celular antes de que se construya',
        'Alcance, etapas y fechas por escrito',
        'Apps para tus clientes: pedir, pagar y seguir su compra',
        'Apps para tu equipo: vendedores, reparto y depósito',
        'Funcionan sin señal donde hace falta',
        'Avisos al celular',
        'Sistemas a medida para lo que ningún programa resuelve',
        'Publicadas a nombre de tu empresa',
        'Medimos cuánto se usa y la ajustamos',
      ],
      tituloSeo: 'Desarrollo de apps y software a medida para empresas',
      boton: 'Quiero mi app',
      whatsapp: 'Hola Valtus, quiero hacer una app para mi empresa.',
      cinta: [
        'Apps para Android',
        'Apps para iPhone',
        'Un solo desarrollo',
        'Para tus clientes',
        'Para tus vendedores',
        'Para el reparto',
        'Para el depósito',
        'Conectada a tu stock',
        'Sin señal',
        'Avisos al celular',
        'Prototipo primero',
        'Por etapas',
        'A nombre de tu empresa',
        'Medimos el uso',
        'Sistemas a medida',
      ],
      // Condiciones de la oferta, no resultados. No se publica cómo se cobra
      // ni se prometen plazos (informe ValtusApps_producto_2026-12.md).
      cifras: [
        { numero: '1', unidad: 'desarrollo', rotulo: 'Una sola app para Android y iPhone. No se hace dos veces lo mismo.' },
        { numero: '0', unidad: 'cargas a mano', rotulo: 'La app lee y escribe en tu sistema: el pedido entra solo y el stock es el real.' },
        { numero: '2', unidad: 'tiendas', rotulo: 'Publicada en Google Play y en App Store, a nombre de tu empresa.' },
      ],
      recorrido: {
        titulo: 'De la idea a la app que tu gente usa todos los días.',
        lista: [
          {
            nombre: 'Empezamos por el problema',
            texto:
              'Antes de dibujar una pantalla entendemos qué tarea hay que resolver, quién la hace hoy y cuánto tarda. A veces la respuesta no es una app, y te lo decimos.',
            puntos: [
              'Qué tarea resuelve, y para quién',
              'Cómo se hace hoy, paso por paso',
              'Si no hace falta una app, te lo decimos',
            ],
            pantalla: 'appProblema',
          },
          {
            nombre: 'La probás antes de construirla',
            texto:
              'No aprobás un documento: aprobás algo que se toca. Te entregamos un prototipo que se abre en tu celular y se recorre como la app real. Lo cambiás las veces que haga falta, cuando cambiar todavía es fácil.',
            puntos: [
              'Un prototipo en tu propio celular',
              'Probado con quienes la van a usar',
              'Los cambios, antes de construir',
            ],
            pantalla: 'appPrototipo',
          },
          {
            nombre: 'Conectada a tu operación',
            texto:
              'Es lo que separa una app que se usa de una que se abandona. La nuestra lee tu stock real, carga el pedido en tu sistema y registra el cobro. Nadie vuelve a pasar nada a mano.',
            puntos: [
              'Stock, precios y clientes reales',
              'El pedido entra solo a tu sistema',
              'Con el sistema que ya usás, o sobre los nuestros',
            ],
            pantalla: 'appConectada',
          },
          {
            nombre: 'Para tus clientes',
            texto:
              'Tu cliente pide cuando quiere, sin esperar a que lo atiendan: ve lo que hay, con sus precios, repite el pedido de siempre en un toque y sigue la entrega desde el celular.',
            puntos: [
              'Pedir, pagar y seguir la compra',
              'Con su lista de precios y tu stock real',
              'Avisos al celular cuando sale el pedido',
            ],
            pantalla: 'appCliente',
          },
          {
            nombre: 'Para tu equipo en la calle',
            texto:
              'El vendedor toma el pedido en el local del cliente, el reparto registra la entrega con la firma y el depósito arma con el celular. Y si se corta la señal, la app sigue: guarda todo y lo envía sola cuando vuelve.',
            puntos: [
              'Vendedores, reparto y depósito',
              'Funciona sin señal donde hace falta',
              'Todo queda registrado en el momento',
            ],
            pantalla: 'appEquipo',
          },
          {
            nombre: 'También sistemas a medida',
            texto:
              'Hay operaciones que ningún programa hecho resuelve: un portal para tus proveedores, el circuito propio de tu rubro, el control de un proceso que solo existe en tu empresa. Lo estudiamos, lo diseñamos y lo construimos.',
            puntos: [
              'Portales para clientes y proveedores',
              'Circuitos propios de tu rubro',
              'Sobre plataformas que ya funcionan, no de cero',
            ],
            pantalla: 'appSistema',
          },
          {
            nombre: 'Publicada a nombre de tu empresa',
            texto:
              'Tu app aparece en las tiendas con el nombre de tu empresa y en tus propias cuentas. Te acompañamos en el alta, la publicamos y la mantenemos al día cada vez que cambian los teléfonos o las reglas de las tiendas.',
            puntos: [
              'En Google Play y en App Store',
              'Las cuentas son de tu empresa',
              'Nosotros la publicamos y la actualizamos',
            ],
            pantalla: 'appTienda',
          },
          {
            nombre: 'Medimos si se usa',
            texto:
              'Una app publicada no es una app que funciona. Después de lanzarla medimos cuánta gente la abre y cuánto de tu operación pasa por ella, y ajustamos lo que frena el uso.',
            puntos: [
              'Cuántos la usan, semana a semana',
              'Cuánto de tu operación pasa por la app',
              'Ajustes con el uso real a la vista',
            ],
            pantalla: 'appUso',
          },
        ],
      },
      pasos: {
        titulo: 'Primero la probás. Después la construimos.',
        lista: [
          // Nombres cortos: en el teléfono cada uno tiene que entrar en un renglón del mazo.
          { nombre: 'La reunión', texto: 'Nos contás qué querés resolver y quién lo va a usar. Es sin cargo y salís sabiendo si hace falta una app.' },
          { nombre: 'El prototipo', texto: 'Diseñamos cada pantalla y te la damos para tocar en tu celular, con tu gente.' },
          { nombre: 'El alcance', texto: 'Qué hace la app, qué no, las etapas y las fechas. Por escrito, antes de construir.' },
          { nombre: 'La construcción', texto: 'Por etapas, conectada a tu sistema y probada con quienes la van a usar.' },
          { nombre: 'La publicación', texto: 'En las tiendas, a nombre de tu empresa. Después medimos el uso y la ajustamos.' },
        ],
      },
      preguntas: [
        {
          pregunta: '¿Hacen apps para Android y para iPhone?',
          respuesta:
            'Sí, con un solo desarrollo: la misma app funciona en los dos y se publica en las dos tiendas.',
        },
        {
          pregunta: '¿Necesito una app o me alcanza con una web?',
          respuesta:
            'Depende de la tarea. Si se usa todos los días, sin señal o con avisos al celular, conviene una app. Si es algo ocasional, muchas veces alcanza con una web que se instala desde el navegador, sin pasar por las tiendas. Te lo decimos antes de empezar.',
        },
        {
          pregunta: '¿Se conecta con el sistema que ya uso?',
          respuesta:
            'Si tu sistema permite conectarse, sí: la app lee y escribe ahí. Si no lo permite, o todavía no tenés un sistema, la armamos sobre nuestras plataformas, que ya resuelven stock, pedidos, clientes y caja.',
        },
        {
          pregunta: '¿Puedo verla antes de que la construyan?',
          respuesta:
            'Sí. Antes de construir te entregamos un prototipo que se abre en tu celular y se toca como la app real. Lo cambiás las veces que haga falta.',
        },
        {
          pregunta: '¿Funciona sin internet?',
          respuesta:
            'Donde hace falta, sí: en el reparto, en el depósito o en la calle. La app guarda lo que se hace y lo envía sola cuando vuelve la señal. Queda definido en el alcance.',
        },
        {
          pregunta: '¿A nombre de quién se publica?',
          respuesta:
            'De tu empresa. La app aparece en las tiendas con tu nombre y en tus cuentas. El alta de esas cuentas es un trámite tuyo, y te acompañamos en cada paso.',
        },
        {
          pregunta: '¿Cuánto tarda?',
          respuesta:
            'Depende de lo que haga la app. Antes de empezar tenés las etapas y las fechas por escrito. La aprobación de cada tienda la hacen Google y Apple, y esos tiempos no dependen de nosotros.',
        },
        {
          pregunta: '¿Mi gente la va a usar?',
          respuesta:
            'Es la pregunta que más nos importa. Por eso la diseñamos con quienes la van a usar, la probamos con ellos antes de construirla y después medimos el uso real.',
        },
        {
          pregunta: '¿Qué pasa después de publicarla?',
          respuesta:
            'No desaparecemos. Medimos cuánto se usa, corregimos lo que haga falta y la mantenemos al día cuando cambian los teléfonos y las tiendas.',
        },
        {
          pregunta: '¿Hacen también sistemas que no son apps?',
          respuesta:
            'Sí. Portales para clientes o proveedores, circuitos propios de tu rubro, lo que ningún programa hecho resuelve. Lo construimos sobre nuestras plataformas para no arrancar de cero.',
        },
        {
          pregunta: '¿Y si todavía no sé bien qué necesito?',
          respuesta:
            'Es lo más común. Empezamos por entender qué tarea querés resolver y quién la va a hacer. La primera reunión es sin cargo.',
        },
      ],
    },
  ],
};

export const capacidadPorSlug = (slug: string) => capacidades.lista.find((c) => c.slug === slug);

/**
 * El asesor en vivo: la sección de la portada donde el visitante habla con
 * nuestro agente de inteligencia artificial, que atiende como un ejecutivo
 * comercial. Ocupa el lugar que tenía "Soluciones a medida" (decisión del
 * dueño, 7/12/2026). La conversación está en src/components/Conversacion.tsx.
 */
export const asesor = {
  etiqueta: 'Asesor en vivo',
  titulo: 'Contanos qué te complica.',
  texto:
    'Nuestro asesor es una inteligencia artificial que conoce cada servicio y cada plataforma de Valtus. Te escucha, te dice qué te conviene y te deja pedida una reunión con un ejecutivo del equipo.',
  puntos: [
    { titulo: 'Responde al momento', texto: 'A cualquier hora, sin esperar a que alguien se desocupe.' },
    { titulo: 'Te orienta de verdad', texto: 'Te dice si te conviene que lo hagamos nosotros o una plataforma para usar vos.' },
    { titulo: 'Termina en una persona', texto: 'Si querés avanzar, un ejecutivo te llama para la primera reunión, sin cargo.' },
  ],
  nota: 'Es el mismo tipo de agente que armamos para atender a los clientes de tu empresa.',
  notaEnlace: { href: '/capacidades/crm-ia', etiqueta: 'Conocé CRM + IA' },
  // Lo que se muestra en lugar del chat si está apagado (sin clave cargada).
  sinChat: {
    titulo: 'Hablá con un ejecutivo',
    texto: 'Escribinos por WhatsApp o pedí una reunión. La primera es sin cargo: salís sabiendo por dónde empezar.',
  },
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
  // Las plataformas las usa el cliente por su cuenta (Leo, 7/12/2026): se
  // registra, la prueba 7 días gratis y sigue con una suscripción mensual.
  etiqueta: 'Plataformas · Las usás vos',
  titulo: 'Listas para usar. Probalas 7 días gratis.',
  texto:
    'Cuatro plataformas para usar por tu cuenta. Te registrás, hacemos una videollamada de inducción y la probás 7 días gratis. Si te sirve, seguís con una suscripción mensual.',
  lista: [
    {
      slug: 'valtus360',
      rubro: 'Gestión integral',
      nombre: 'Valtus360',
      texto: 'Ventas, stock, compras, facturación y tesorería sobre una sola base, con todos tus canales.',
    },
    {
      slug: 'crm',
      rubro: 'Comercial con IA',
      nombre: 'ValtusCRM',
      texto: 'Agentes de inteligencia artificial que atienden, venden y cobran por WhatsApp, Instagram y Mercado Libre.',
    },
    {
      slug: 'pos',
      rubro: 'Punto de venta',
      nombre: 'ValtusPOS',
      texto: 'Venta, facturación, stock y caja para comercios de mostrador, con uno o varios locales.',
    },
    {
      slug: 'valpaq',
      rubro: 'Última milla',
      nombre: 'Valpaq',
      texto: 'Envíos, rutas, choferes y liquidaciones para el reparto de tiendas online y de Mercado Libre.',
    },
  ],
  industriasTitulo: 'Industrias',
  industrias: [
    'Logística y distribución',
    'Retail con sucursales',
    'Fabricación e importación',
    'Consumo masivo',
    'Indumentaria',
    'Comercios de mostrador',
    'Mensajería y última milla',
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
  { href: '/#asesor', etiqueta: 'Asesor en vivo' },
  { href: '/#metodo', etiqueta: 'Cómo trabajamos' },
];
