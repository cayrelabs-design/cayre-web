import type { ReactNode } from 'react';
import { type ClaveDePantalla, Foto, PANTALLAS } from './MuroDeSoluciones';
import { Telefono } from './PantallasApps';
import { VentanaTableroGestion } from './PantallasGestion';

/**
 * La vitrina: la imagen de cada servicio y de cada plataforma.
 *
 * Una pantalla grande, del ancho de un sistema de escritorio (menú lateral,
 * tabla, gráfico, lo que ese servicio realmente entrega), y encima una
 * pantalla chica flotando. Es la manera en que un producto de software se
 * muestra: una captura grande que se sale del marco, no tres tarjetas.
 *
 * Todo está dibujado en código, con datos de ejemplo que cierran entre sí
 * (las sumas dan) y fotos libres de uso (FOTOS_DE_MUESTRA.md). Ningún dato ni
 * producto es de un cliente. Es de adorno (aria-hidden): lo que cuenta ya
 * está escrito al lado.
 */

/** El marco de una pantalla grande: la barra de la ventana y el contenido. */
function Grande({ titulo, clara, children }: { titulo: string; clara?: boolean; children: ReactNode }) {
  return (
    <div className={clara ? 'pantalla pantalla-grande pantalla-clara' : 'pantalla pantalla-grande'}>
      <div className="pantalla-barra">
        <i />
        <i />
        <i />
        <span className="pantalla-url">{titulo}</span>
      </div>
      {children}
    </div>
  );
}

/** El menú lateral de un sistema: la marca, las secciones y quién está usando. */
function Lateral({ marca, items, activo }: { marca: string; items: string[]; activo: string }) {
  return (
    <div className="flex w-[7.5rem] flex-none flex-col gap-0.5 border-r border-white/[0.07] bg-white/[0.025] p-2.5">
      <p className="mb-2 flex items-center gap-1.5 px-1 text-[11px] font-bold text-white">
        <span className="grid size-4 place-items-center rounded-[4px] bg-[#1089c6] text-[8px]">V</span>
        {marca}
      </p>
      {items.map((item) => (
        <span
          key={item}
          className={`flex items-center gap-2 rounded-md px-1.5 py-[0.3125rem] text-[10px] ${
            item === activo ? 'bg-white/10 font-semibold text-white' : 'text-white/55'
          }`}
        >
          <span className={`size-1.5 rounded-[2px] ${item === activo ? 'bg-[#4fb4ee]' : 'bg-white/25'}`} />
          {item}
        </span>
      ))}
      <span className="mt-auto flex items-center gap-1.5 border-t border-white/[0.07] px-1 pt-2">
        <span className="grid size-5 flex-none place-items-center rounded-full bg-[#c98a5b] text-[8px] font-bold text-white">SR</span>
        <span className="text-[9px] leading-tight text-white/55">
          <b className="block font-semibold text-white/90">Sofía R.</b>Administración
        </span>
      </span>
    </div>
  );
}

/** Una cifra con su rótulo, como las de arriba de un tablero. */
function Cifra({ rotulo, valor, nota, verde }: { rotulo: string; valor: string; nota?: string; verde?: boolean }) {
  return (
    <span className="rounded-lg bg-white/[0.055] px-2.5 py-2">
      <span className="block text-[9px] text-white/50">{rotulo}</span>
      <b className={`block text-[13px] leading-tight whitespace-nowrap ${verde ? 'text-[#3dd68c]' : 'text-white'}`}>{valor}</b>
      {nota ? <span className="block text-[8.5px] text-[#3dd68c]">{nota}</span> : null}
    </span>
  );
}

/* ── E-commerce: la portada de una tienda ─────────────────────────────── */
function VentanaTienda() {
  const productos: [string, string, string][] = [
    ['sofa', 'Sofá Oslo 3 cuerpos', '$ 489.900'],
    ['butaca', 'Butaca Nube', '$ 214.500'],
    ['lampara', 'Lámpara Ananá', '$ 68.900'],
    ['mesa', 'Mesas nido Roble', '$ 132.000'],
  ];
  return (
    <Grande titulo="oslohome.com.ar" clara>
      {/* Lo que el comprador mira primero: envío y cómo se paga. */}
      <p className="bg-[#0b1020] py-1.5 text-center text-[9px] font-medium tracking-[0.04em] text-white/85">
        Envío gratis a todo el país · Pagá con MercadoPago o MODO
      </p>
      <div className="flex items-center gap-5 border-b border-[#e2e6ee] bg-white px-4 py-2.5">
        <span className="text-[14px] font-extrabold tracking-[0.2em] text-[#0b1020]">OSLO</span>
        <span className="flex gap-3.5 text-[10px] font-medium text-[#5b6478]">
          <span className="text-[#0b1020]">Sillones</span>
          <span>Mesas</span>
          <span>Iluminación</span>
          <span>Deco</span>
          <span className="text-[#c2410c]">Ofertas</span>
        </span>
        <span className="ml-auto w-36 rounded-full bg-[#f1f3f7] px-3 py-1.5 text-[9.5px] text-[#8a93a6]">Buscar productos</span>
        <span className="relative grid size-7 place-items-center rounded-full bg-[#0b1020] text-white">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2 3h2l1.4 7h6.4L13 5H5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute -top-1 -right-1 grid size-3.5 place-items-center rounded-full bg-[#1089c6] text-[8px] font-bold">2</span>
        </span>
      </div>
      <div className="p-4">
        <div className="relative overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element -- foto de muestra ya optimizada */}
          <img src="/muestras/ambiente.webp" alt="" width={900} height={400} loading="lazy" decoding="async" className="h-[6.5rem] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1020]/75 via-[#0b1020]/25 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-5">
            <span className="text-[9px] font-semibold tracking-[0.14em] text-white/80 uppercase">Colección invierno</span>
            <span className="mt-1 text-[19px] leading-[1.05] font-bold tracking-tight text-white">
              Tu living,
              <br />
              renovado.
            </span>
            <span className="mt-2 self-start rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#0b1020]">Ver colección</span>
          </div>
        </div>
        <b className="mt-3.5 block text-[12.5px] text-[#0b1020]">Más vendidos</b>
        <div className="mt-2 grid grid-cols-4 gap-3">
          {productos.map(([foto, nombre, precio]) => (
            <div key={foto}>
              <Foto archivo={foto} lado={210} className="aspect-[5/4] w-full rounded-lg bg-[#e6e9ef]" />
              <p className="mt-1.5 text-[10.5px] leading-tight font-semibold text-[#0b1020]">{nombre}</p>
              <p className="text-[12.5px] font-bold tracking-tight text-[#0b1020]">{precio}</p>
              <p className="text-[9px] font-medium text-[#0b7a52]">6 cuotas sin interés</p>
            </div>
          ))}
        </div>
      </div>
    </Grande>
  );
}

/* ── Sistemas de gestión: el stock ────────────────────────────────────── */
function VentanaGestion() {
  const filas: [string, string, string, string, string, string, string, 'ok' | 'bajo' | 'sin'][] = [
    ['remera', 'Remera básica blanca · M', 'RB-0012-M', 'Central', '240', '60', '$ 18.900', 'ok'],
    ['jean', 'Jean recto azul · 42', 'JR-0340-42', 'Central', '86', '40', '$ 48.900', 'ok'],
    ['buzo', 'Buzo canguro gris · L', 'BC-0077-L', 'Norte', '3', '20', '$ 38.700', 'bajo'],
    ['campera', 'Campera denim · M', 'CD-0150-M', 'Central', '0', '10', '$ 79.900', 'sin'],
    ['gorra', 'Gorra clásica blanca', 'GC-0031', 'Norte', '54', '15', '$ 14.500', 'ok'],
    ['remera-v', 'Remera cuello V negra · L', 'RV-0044-L', 'Central', '132', '50', '$ 21.900', 'ok'],
  ];
  const estado = {
    ok: ['En stock', 'bg-[#3dd68c]/15 text-[#3dd68c]'],
    bajo: ['Bajo mínimo', 'bg-[#f5a524]/15 text-[#f5a524]'],
    sin: ['Sin stock', 'bg-[#ff6b4a]/15 text-[#ff8a70]'],
  };
  return (
    <Grande titulo="Gestión · Stock">
      <div className="flex">
        <Lateral marca="Gestión" activo="Stock" items={['Tablero', 'Ventas', 'Stock', 'Compras', 'Caja', 'Facturación', 'Clientes', 'Reportes']} />
        <div className="min-w-0 flex-1 p-3.5">
          <div className="flex items-center gap-2">
            <b className="text-[15px] text-white">Stock</b>
            <span className="ml-3 flex gap-1 text-[9.5px] font-medium text-white/55">
              <span className="rounded-full bg-white/10 px-2 py-1 text-white">Todos</span>
              <span className="px-2 py-1">Bajo mínimo · 12</span>
              <span className="px-2 py-1">Sin stock · 4</span>
            </span>
            <span className="ml-auto rounded-full bg-[#1089c6] px-2.5 py-1.5 text-[9.5px] font-semibold text-white">+ Nuevo producto</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Cifra rotulo="Productos activos" valor="1.284" />
            <Cifra rotulo="Stock valorizado" valor="$ 184,6 M" />
            <Cifra rotulo="Depósitos" valor="Central · Norte" />
          </div>
          <div className="mt-3 grid grid-cols-[1fr_3.25rem_2.25rem_2.5rem_3.75rem_4.5rem] gap-x-2 border-b border-white/10 pb-1.5 text-[8.5px] font-semibold tracking-wide text-white/40 uppercase">
            <span>Producto</span>
            <span>Depósito</span>
            <span className="text-right">Stock</span>
            <span className="text-right">Mín.</span>
            <span className="text-right">Precio</span>
            <span className="text-right">Estado</span>
          </div>
          {filas.map(([foto, nombre, sku, deposito, stock, minimo, precio, e]) => (
            <div
              key={sku}
              className="grid grid-cols-[1fr_3.25rem_2.25rem_2.5rem_3.75rem_4.5rem] items-center gap-x-2 border-b border-white/[0.06] py-1.5 text-[10px] text-white/75"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Foto archivo={foto} lado={80} className="size-7 flex-none rounded-md" />
                <span className="min-w-0">
                  <span className="block truncate font-medium text-white">{nombre}</span>
                  <span className="block font-mono text-[8.5px] text-white/40">{sku}</span>
                </span>
              </span>
              <span>{deposito}</span>
              <b className={`text-right ${e === 'ok' ? 'text-white' : e === 'bajo' ? 'text-[#f5a524]' : 'text-[#ff8a70]'}`}>{stock}</b>
              <span className="text-right text-white/45">{minimo}</span>
              <span className="text-right">{precio}</span>
              <span className="text-right">
                <span className={`rounded-full px-1.5 py-0.5 text-[8.5px] font-semibold whitespace-nowrap ${estado[e][1]}`}>{estado[e][0]}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Grande>
  );
}

/* ── CRM + IA: la bandeja de conversaciones ───────────────────────────── */
function VentanaCrm() {
  const conversaciones: [string, string, string, string, string, string, number][] = [
    ['ML', '#c98a5b', 'Martina López', 'Dale, pago por transferencia 🙌', '10:42', '#25d366', 0],
    ['JP', '#5b8def', 'Julián Pereyra', '¿Hacen envíos a Rosario?', '10:38', '#e1306c', 2],
    ['CA', '#8b5cf6', 'Carla Acosta', 'Perfecto, quedo atenta al presupuesto', '10:21', '#25d366', 0],
    ['DM', '#0ea5a4', 'Diego Méndez', 'Necesito factura A, ¿puede ser?', '09:57', '#4fb4ee', 1],
    ['LG', '#e0795a', 'Lucía Gómez', 'Gracias! Ya lo recibí 😊', 'Ayer', '#25d366', 0],
    ['RS', '#64748b', 'Ramiro Sosa', '¿Tienen local a la calle?', 'Ayer', '#e1306c', 0],
  ];
  const hora = 'ml-2 inline-block translate-y-[3px] text-[8px] text-white/45';
  const etapas: [string, 'hecha' | 'activa' | 'falta'][] = [
    ['Consulta', 'hecha'],
    ['Presupuesto', 'hecha'],
    ['Pago', 'activa'],
    ['Entrega', 'falta'],
  ];
  return (
    <Grande titulo="CRM · Conversaciones">
      <div className="flex">
        {/* La lista de conversaciones, de todos los canales. */}
        <div className="w-[11.25rem] flex-none border-r border-white/[0.07]">
          <div className="flex items-center justify-between px-3 pt-3 pb-2">
            <b className="text-[12.5px] text-white">Conversaciones</b>
            <span className="rounded-full bg-[#1089c6] px-1.5 py-0.5 text-[8.5px] font-bold text-white">18</span>
          </div>
          <div className="flex gap-1 px-3 pb-2 text-[9px] font-medium text-white/55">
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-white">Todas</span>
            <span className="px-1.5 py-0.5">Sin responder · 3</span>
          </div>
          {conversaciones.map(([iniciales, color, nombre, texto, cuando, canal, sinLeer], i) => (
            <div key={nombre} className={`flex items-center gap-2 px-3 py-2.5 ${i === 0 ? 'bg-white/[0.07]' : ''}`}>
              <span className="relative grid size-7 flex-none place-items-center rounded-full text-[9px] font-bold text-white" style={{ background: color }}>
                {iniciales}
                <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-[#0e1628]" style={{ background: canal }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-1">
                  <b className="truncate text-[10px] text-white">{nombre}</b>
                  <span className="text-[8px] text-white/40">{cuando}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="min-w-0 flex-1 truncate text-[9px] text-white/50">{texto}</span>
                  {sinLeer ? (
                    <span className="grid size-3.5 flex-none place-items-center rounded-full bg-[#3dd68c] text-[8px] font-bold text-[#05080f]">{sinLeer}</span>
                  ) : null}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* La conversación abierta: responde el agente de IA. */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
            <b className="text-[11.5px] text-white">Martina López</b>
            <span className="text-[9px] text-white/45">WhatsApp</span>
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-[#3dd68c]/15 px-2 py-1 text-[9px] font-semibold text-[#3dd68c]">
              <span className="size-1.5 rounded-full bg-[#3dd68c]" />
              IA atendiendo
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-1.5 bg-[#0b141c] px-3 py-3 text-[10.5px] leading-snug text-white/90">
            <p className="max-w-[80%] self-start rounded-xl rounded-tl-sm bg-[#1f2c38] px-2.5 py-1.5">
              Hola! ¿Tienen el sofá Oslo en gris?
              <span className={hora}>10:41</span>
            </p>
            <div className="max-w-[84%] self-end rounded-xl rounded-tr-sm bg-[#0f5f8c] p-1.5">
              <div className="flex items-center gap-2 rounded-lg bg-black/20 p-1.5">
                <Foto archivo="sofa" lado={80} className="size-9 flex-none rounded-md" />
                <span>
                  <span className="block text-[10px] leading-tight font-semibold text-white">Sofá Oslo 3 cuerpos · Gris</span>
                  <span className="block text-[9px] text-white/70">$ 489.900 · quedan 14</span>
                </span>
              </div>
              <p className="px-1 pt-1.5 pb-0.5">
                Sí, quedan 14 en gris. ¿Te lo mando mañana?
                <span className={hora}>10:41 ✓✓</span>
              </p>
            </div>
            <p className="max-w-[80%] self-start rounded-xl rounded-tl-sm bg-[#1f2c38] px-2.5 py-1.5">
              Dale, pago por transferencia 🙌
              <span className={hora}>10:42</span>
            </p>
            <p className="max-w-[84%] self-end rounded-xl rounded-tr-sm bg-[#0f5f8c] px-2.5 py-1.5">
              Listo, te armé el pedido #4821 y te paso los datos.
              <span className={hora}>10:42 ✓✓</span>
            </p>
          </div>
          <div className="flex items-center gap-2 border-t border-white/[0.07] px-3 py-2">
            <span className="flex-1 rounded-full bg-white/[0.07] px-3 py-1.5 text-[9.5px] text-white/40">Escribí un mensaje</span>
            <span className="rounded-full border border-white/20 px-2 py-1 text-[9px] font-medium text-white/70">Tomar la conversación</span>
          </div>
        </div>

        {/* La ficha: quién es, qué quiere comprar y en qué etapa está. */}
        <div className="w-[9.75rem] flex-none border-l border-white/[0.07] p-3">
          <span className="text-[8.5px] font-semibold tracking-wide text-white/40 uppercase">Oportunidad</span>
          <b className="mt-1 block text-[11px] leading-tight text-white">Sofá Oslo 3 cuerpos</b>
          <b className="block text-[14px] tracking-tight text-white">$ 489.900</b>
          <ol className="mt-3 flex flex-col gap-2">
            {etapas.map(([nombre, e]) => (
              <li key={nombre} className={`flex items-center gap-2 text-[10px] ${e === 'falta' ? 'text-white/40' : 'text-white'}`}>
                <span
                  className="grid size-3.5 flex-none place-items-center rounded-full text-[8px] font-bold"
                  style={
                    e === 'hecha'
                      ? { background: '#3dd68c', color: '#05080f' }
                      : e === 'activa'
                        ? { background: '#4fb4ee', boxShadow: '0 0 0 3px rgba(79,180,238,0.25)' }
                        : { border: '1.5px solid rgba(255,255,255,0.3)' }
                  }
                >
                  {e === 'hecha' ? '✓' : ''}
                </span>
                <span className={e === 'activa' ? 'font-semibold' : ''}>{nombre}</span>
              </li>
            ))}
          </ol>
          <div className="mt-3 rounded-lg bg-white/[0.055] p-2 text-[9px] leading-snug text-white/55">
            <b className="block text-[9.5px] text-white">Próximo paso</b>
            Confirmar la transferencia · hoy 12:00
          </div>
          <div className="mt-2 rounded-lg bg-[#3dd68c]/10 p-2 text-[9px] leading-snug text-[#3dd68c]">
            <b className="block text-[9.5px]">La IA la calificó</b>
            Lista para cerrar
          </div>
        </div>
      </div>
    </Grande>
  );
}

/* ── Marketing digital: las campañas y el aviso que está corriendo ────── */
function VentanaMarketing() {
  const campanas: [string, string, string, string, string][] = [
    ['#e1306c', 'Invierno · Colección', 'Instagram', '$ 180.000', '$ 1.420.000'],
    ['#4285f4', 'Búsqueda · Sillones', 'Google', '$ 150.000', '$ 1.090.000'],
    ['#8b5cf6', 'Remarketing · Carrito', 'Instagram', '$ 90.000', '$ 670.000'],
  ];
  return (
    <Grande titulo="Marketing · Campañas">
      <div className="flex">
        <div className="min-w-0 flex-1 p-3.5">
          <div className="flex items-center justify-between">
            <b className="text-[15px] text-white">Campañas</b>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9.5px] text-white/70">1 – 30 jun ▾</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            <Cifra rotulo="Inversión" valor="$ 420.000" />
            <Cifra rotulo="Ventas" valor="$ 3.180.000" verde />
            <Cifra rotulo="Pedidos" valor="118" />
            <Cifra rotulo="Costo por venta" valor="$ 3.560" />
          </div>
          <svg viewBox="0 0 400 104" className="mt-3 w-full" fill="none">
            <path d="M0 14 H400 M0 40 H400 M0 66 H400 M0 92 H400" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
            <path d="M0 80 C40 76 64 62 104 58 S170 40 214 43 S300 18 400 8 V92 H0Z" fill="url(#relleno-marketing)" />
            <path d="M0 80 C40 76 64 62 104 58 S170 40 214 43 S300 18 400 8" stroke="#4fb4ee" strokeWidth="2.25" strokeLinecap="round" />
            <path d="M0 87 C60 85 120 84 200 82 S320 79 400 77" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="300" cy="21" r="3.5" fill="#05080f" stroke="#4fb4ee" strokeWidth="2" />
            <defs>
              <linearGradient id="relleno-marketing" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#4fb4ee" stopOpacity="0.3" />
                <stop offset="1" stopColor="#4fb4ee" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex items-center justify-between text-[8.5px] text-white/40">
            <span>1 jun</span>
            <span>10 jun</span>
            <span>20 jun</span>
            <span>30 jun</span>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_3.5rem_3.25rem_4rem_4.5rem] gap-x-2 border-b border-white/10 pb-1.5 text-[8.5px] font-semibold tracking-wide text-white/40 uppercase">
            <span>Campaña</span>
            <span>Canal</span>
            <span>Estado</span>
            <span className="text-right">Inversión</span>
            <span className="text-right">Ventas</span>
          </div>
          {campanas.map(([color, nombre, canal, inversion, ventas]) => (
            <div
              key={nombre}
              className="grid grid-cols-[1fr_3.5rem_3.25rem_4rem_4.5rem] items-center gap-x-2 border-b border-white/[0.06] py-1.5 text-[10px] text-white/75"
            >
              <span className="flex items-center gap-1.5 truncate font-medium text-white">
                <span className="size-2 flex-none rounded-full" style={{ background: color }} />
                {nombre}
              </span>
              <span>{canal}</span>
              <span className="text-[#3dd68c]">● Activa</span>
              <span className="text-right">{inversion}</span>
              <b className="text-right text-white">{ventas}</b>
            </div>
          ))}
        </div>

        {/* El aviso, tal como lo ve la gente en su teléfono. */}
        <div className="w-[11.5rem] flex-none border-l border-white/[0.07] p-3">
          <span className="text-[8.5px] font-semibold tracking-wide text-white/40 uppercase">Aviso en circulación</span>
          <div className="mt-2 overflow-hidden rounded-lg bg-white text-[#0b1020]">
            <div className="flex items-center gap-1.5 px-2 py-1.5">
              <span className="grid size-5 place-items-center rounded-full bg-[#0b1020] text-[7px] font-extrabold tracking-wider text-white">O</span>
              <span className="text-[9px] leading-tight">
                <b className="block">oslohome</b>
                <span className="text-[#8a93a6]">Publicidad</span>
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- foto de muestra ya optimizada */}
            <img src="/muestras/ambiente.webp" alt="" width={900} height={400} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
            <div className="flex items-center justify-between bg-[#eef1f5] px-2 py-1.5 text-[9px] font-semibold">
              Comprar ahora
              <span>›</span>
            </div>
            <p className="px-2 py-1.5 text-[8.5px] leading-snug">
              <b>oslohome</b> Renová tu living. 6 cuotas sin interés y envío gratis.
            </p>
          </div>
        </div>
      </div>
    </Grande>
  );
}

/* ── Dashboards: el resumen del día ───────────────────────────────────── */
function VentanaDashboards() {
  const canales: [string, string, string, string][] = [
    ['#4fb4ee', 'Sucursal Centro', '$ 3,1 M', '37 %'],
    ['#3dd68c', 'Tienda online', '$ 2,9 M', '34 %'],
    ['#8b5cf6', 'Sucursal Norte', '$ 2,4 M', '29 %'],
  ];
  const top: [string, string, string][] = [
    ['remera', 'Remera básica blanca', '86 u.'],
    ['jean', 'Jean recto azul', '41 u.'],
  ];
  return (
    <Grande titulo="Dashboard · Resumen">
      <div className="flex">
        <Lateral marca="Dashboard" activo="Resumen" items={['Resumen', 'Ventas', 'Stock', 'Caja', 'Logística', 'Marketing', 'Alertas']} />
        <div className="min-w-0 flex-1 p-3.5">
          <div className="flex items-center gap-2">
            <b className="text-[15px] text-white">Hoy</b>
            <span className="flex items-center gap-1.5 rounded-full bg-[#3dd68c]/15 px-2 py-1 text-[9px] font-semibold text-[#3dd68c]">
              <span className="respirar size-1.5 rounded-full bg-[#3dd68c]" />
              En vivo · 14:32
            </span>
            <span className="ml-auto rounded-full border border-white/15 px-2.5 py-1 text-[9.5px] text-white/70">Todas las sucursales ▾</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            <Cifra rotulo="Ventas de hoy" valor="$ 8.412.300" nota="▲ 12 % vs. ayer" />
            <Cifra rotulo="Pedidos" valor="312" />
            <Cifra rotulo="Ticket promedio" valor="$ 26.960" />
            <Cifra rotulo="Entregas en curso" valor="27" />
          </div>
          <div className="mt-3 grid grid-cols-[1fr_11rem] gap-3">
            <div className="rounded-lg bg-white/[0.04] p-2.5">
              <div className="flex items-center justify-between text-[9.5px] text-white/55">
                <b className="text-[10.5px] text-white">Ventas por hora</b>
                <span className="flex gap-2.5">
                  <span className="flex items-center gap-1">
                    <span className="h-0.5 w-3 rounded bg-[#4fb4ee]" />
                    Hoy
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-0.5 w-3 rounded bg-white/35" />
                    Ayer
                  </span>
                </span>
              </div>
              <svg viewBox="0 0 300 96" className="mt-2 w-full" fill="none">
                <path d="M0 12 H300 M0 36 H300 M0 60 H300 M0 84 H300" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                <path d="M0 76 C24 72 40 52 66 48 S104 60 130 40 S170 20 196 26 S228 34 240 30 V84 H0Z" fill="url(#relleno-dashboard)" />
                <path d="M0 76 C24 72 40 52 66 48 S104 60 130 40 S170 20 196 26 S228 34 240 30" stroke="#4fb4ee" strokeWidth="2.25" strokeLinecap="round" />
                <path d="M0 78 C30 76 46 60 70 58 S110 64 136 50 S180 36 206 40 S260 52 300 62" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeDasharray="4 4" />
                <circle cx="240" cy="30" r="3.5" fill="#05080f" stroke="#4fb4ee" strokeWidth="2" />
                <path d="M240 34 V84" stroke="#4fb4ee" strokeOpacity="0.5" strokeDasharray="2 3" />
                <defs>
                  <linearGradient id="relleno-dashboard" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#4fb4ee" stopOpacity="0.3" />
                    <stop offset="1" stopColor="#4fb4ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex justify-between text-[8.5px] text-white/40">
                <span>9 h</span>
                <span>12 h</span>
                <span>15 h</span>
                <span>18 h</span>
                <span>21 h</span>
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.04] p-2.5">
              <b className="text-[10.5px] text-white">Por canal</b>
              <div className="mt-2 flex h-2 overflow-hidden rounded-full">
                <span className="bg-[#4fb4ee]" style={{ width: '37%' }} />
                <span className="bg-[#3dd68c]" style={{ width: '34%' }} />
                <span className="bg-[#8b5cf6]" style={{ width: '29%' }} />
              </div>
              <ul className="mt-2.5 flex flex-col gap-1.5 text-[9.5px] text-white/70">
                {canales.map(([color, nombre, monto, parte]) => (
                  <li key={nombre} className="flex items-center gap-1.5">
                    <span className="size-1.5 flex-none rounded-full" style={{ background: color }} />
                    <span className="flex-1 whitespace-nowrap">{nombre}</span>
                    <b className="whitespace-nowrap text-white">{monto}</b>
                    <span className="w-6 text-right text-white/40">{parte}</span>
                  </li>
                ))}
              </ul>
              <b className="mt-3 block text-[10.5px] text-white">Lo más vendido</b>
              <ul className="mt-1.5 flex flex-col gap-1.5 text-[9.5px] text-white/70">
                {top.map(([foto, nombre, unidades]) => (
                  <li key={foto} className="flex items-center gap-1.5">
                    <Foto archivo={foto} lado={80} className="size-5 flex-none rounded" />
                    <span className="min-w-0 flex-1 truncate">{nombre}</span>
                    <b className="text-white">{unidades}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Grande>
  );
}

/* ── Consultoría: el diagnóstico de la operación ──────────────────────── */
function VentanaConsultoria() {
  const circuito: [string, string, boolean][] = [
    ['Venta', '2 min', false],
    ['Stock', '1 h 40', true],
    ['Facturación', '35 min', true],
    ['Despacho', '1 día', false],
    ['Cobranza', '12 días', false],
  ];
  const hallazgos: [string, string, string][] = [
    ['Alta', 'El pedido se carga dos veces: en la tienda y en el sistema.', 'Stock'],
    ['Alta', 'La factura se hace a mano al final del día.', 'Facturación'],
    ['Media', 'El cliente no recibe aviso cuando sale su pedido.', 'Despacho'],
  ];
  const etapas: [string, string, number, number][] = [
    ['Etapa 1', 'Stock unificado', 0, 34],
    ['Etapa 2', 'Facturación automática', 24, 34],
    ['Etapa 3', 'Tienda y CRM conectados', 50, 50],
  ];
  return (
    <Grande titulo="Diagnóstico de operación · Informe" clara>
      <div className="flex">
        <div className="flex w-[9.25rem] flex-none flex-col gap-0.5 border-r border-[#e2e6ee] bg-white/60 p-3 text-[10px] text-[#5b6478]">
          <b className="mb-2 text-[11px] leading-tight text-[#0b1020]">Diagnóstico de operación</b>
          <span className="px-1.5 py-1">1. Cómo se trabaja hoy</span>
          <span className="rounded-md bg-[#0b1020] px-1.5 py-1 font-semibold text-white">2. Dónde se pierde tiempo</span>
          <span className="px-1.5 py-1">3. Plan por etapas</span>
          <span className="px-1.5 py-1">4. Alcance y plazos</span>
          <span className="mt-auto border-t border-[#e2e6ee] pt-2 text-[9px] leading-snug">
            14 procesos relevados
            <br />
            9 entrevistas · 3 sectores
          </span>
        </div>
        <div className="min-w-0 flex-1 p-3.5">
          <b className="text-[14px] text-[#0b1020]">El circuito de un pedido, paso a paso</b>
          <div className="mt-3 flex items-start">
            {circuito.map(([paso, tiempo, alerta], i) => (
              <div key={paso} className="flex flex-1 items-start">
                <div className="flex-1 text-center">
                  <span
                    className={`block rounded-lg border py-2 text-[10px] font-semibold ${
                      alerta ? 'border-[#f08c3c] bg-[#fff1e3] text-[#9a4a0c]' : 'border-[#d5dae3] bg-white text-[#0b1020]'
                    }`}
                  >
                    {paso}
                  </span>
                  <span className={`mt-1 block text-[9px] ${alerta ? 'font-semibold text-[#c2410c]' : 'text-[#5b6478]'}`}>{tiempo}</span>
                </div>
                {i < circuito.length - 1 ? <span className="w-4 pt-2 text-center text-[10px] text-[#8a93a6]">→</span> : null}
              </div>
            ))}
          </div>
          <div className="mt-3.5 grid grid-cols-[1.1fr_1fr] gap-3.5">
            <div>
              <span className="text-[8.5px] font-semibold tracking-wide text-[#8a93a6] uppercase">Lo que encontramos</span>
              <ul className="mt-1.5 flex flex-col gap-1.5">
                {hallazgos.map(([prioridad, texto, sector]) => (
                  <li key={texto} className="rounded-lg bg-white p-2 text-[9.5px] leading-snug text-[#0b1020] shadow-[0_1px_0_rgba(11,16,32,0.08)]">
                    <span className="mb-1 flex items-center gap-1.5 text-[8.5px] font-semibold">
                      <span className={`rounded-full px-1.5 py-0.5 ${prioridad === 'Alta' ? 'bg-[#fde4d8] text-[#c2410c]' : 'bg-[#fdf1cf] text-[#92600a]'}`}>
                        Prioridad {prioridad.toLowerCase()}
                      </span>
                      <span className="text-[#8a93a6]">{sector}</span>
                    </span>
                    {texto}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[8.5px] font-semibold tracking-wide text-[#8a93a6] uppercase">Plan por etapas</span>
              <div className="mt-1.5 rounded-lg bg-white p-2.5 shadow-[0_1px_0_rgba(11,16,32,0.08)]">
                <div className="flex justify-between text-[8px] text-[#8a93a6]">
                  <span>Mes 1</span>
                  <span>Mes 2</span>
                  <span>Mes 3</span>
                </div>
                <div className="mt-1.5 flex flex-col gap-2">
                  {etapas.map(([etapa, nombre, desde, ancho], i) => (
                    <div key={etapa}>
                      <span className="text-[9px] text-[#0b1020]">
                        <b>{etapa}</b> · {nombre}
                      </span>
                      <span className="mt-0.5 block h-2 rounded-full bg-[#eef1f5]">
                        <span
                          className="block h-full rounded-full"
                          style={{ marginLeft: `${desde}%`, width: `${ancho}%`, background: ['#0b65a0', '#1089c6', '#4fb4ee'][i] }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-2 rounded-lg bg-[#0b1020] px-2.5 py-2 text-[9.5px] leading-snug text-white">
                <b className="block">Por dónde empezar</b>
                Unificar el stock: destraba las otras dos etapas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Grande>
  );
}

/* ── Punto de venta: el mostrador ─────────────────────────────────────── */
function VentanaPos() {
  const productos: [string, string, string][] = [
    ['remera', 'Remera básica', '$ 18.900'],
    ['jean', 'Jean recto azul', '$ 48.900'],
    ['buzo', 'Buzo canguro', '$ 38.700'],
    ['campera', 'Campera denim', '$ 79.900'],
    ['gorra', 'Gorra clásica', '$ 14.500'],
    ['remera-v', 'Remera cuello V', '$ 21.900'],
  ];
  const ticket: [string, string, string][] = [
    ['2', 'Remera básica', '$ 37.800'],
    ['1', 'Jean recto azul', '$ 48.900'],
    ['1', 'Gorra clásica', '$ 14.500'],
  ];
  return (
    <Grande titulo="Punto de venta · Caja 2">
      <div className="flex">
        {/* El ticket de la venta en curso. */}
        <div className="flex w-[12.5rem] flex-none flex-col border-r border-white/[0.07] bg-white/[0.025] p-3">
          <div className="flex items-baseline justify-between">
            <b className="text-[12px] text-white">Venta #1284</b>
            <span className="text-[9px] text-white/45">Atiende Sofía R.</span>
          </div>
          <ul className="mt-2 flex flex-col text-[10px] text-white/80">
            {ticket.map(([cantidad, nombre, importe]) => (
              <li key={nombre} className="flex items-center gap-2 border-b border-white/[0.08] py-1.5">
                <span className="grid size-[1.125rem] flex-none place-items-center rounded-md bg-white/10 text-[9px] font-semibold text-white">{cantidad}</span>
                <span className="flex-1">{nombre}</span>
                <b className="font-medium text-white">{importe}</b>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between pt-3">
            <span className="text-[9px] leading-tight text-white/50">
              Total · 4 artículos
              <span className="block">IVA incluido</span>
            </span>
            <b className="text-[20px] leading-none tracking-tight text-white">$ 101.200</b>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[9.5px] font-semibold">
            <span className="rounded-lg bg-white/[0.07] py-1.5 text-white/70">Efectivo</span>
            <span className="rounded-lg bg-[#1089c6]/20 py-1.5 text-[#4fb4ee] shadow-[inset_0_0_0_1px_rgba(79,180,238,0.6)]">Tarjeta</span>
            <span className="rounded-lg bg-white/[0.07] py-1.5 text-white/70">QR</span>
          </div>
          <p className="mt-2 rounded-full bg-[#3dd68c] py-2 text-center text-[11px] font-bold text-[#05080f]">Cobrar $ 101.200</p>
          <p className="mt-2 text-center text-[8.5px] text-white/45">Emite la factura B al cobrar</p>
        </div>

        <div className="min-w-0 flex-1 p-3.5">
          <div className="flex items-center gap-2">
            <span className="flex flex-1 items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1.5 text-[10px] text-white/45">
              <span className="flex h-3 items-stretch gap-[1.5px]">
                {[2, 1, 2, 1, 1, 2].map((ancho, i) => (
                  <span key={i} className="bg-white/60" style={{ width: ancho }} />
                ))}
              </span>
              Escaneá o buscá un producto
            </span>
            <span className="text-[9.5px] text-white/55">Sucursal Centro</span>
          </div>
          <div className="mt-2.5 flex gap-1 text-[9.5px] font-medium text-white/55">
            <span className="rounded-full bg-white px-2.5 py-1 text-[#0b1020]">Todo</span>
            <span className="rounded-full bg-white/[0.07] px-2.5 py-1">Remeras</span>
            <span className="rounded-full bg-white/[0.07] px-2.5 py-1">Pantalones</span>
            <span className="rounded-full bg-white/[0.07] px-2.5 py-1">Abrigos</span>
            <span className="rounded-full bg-white/[0.07] px-2.5 py-1">Accesorios</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {productos.map(([foto, nombre, precio], i) => (
              <div
                key={foto}
                className="overflow-hidden rounded-lg bg-white/[0.06]"
                style={i === 0 || i === 1 || i === 4 ? { boxShadow: 'inset 0 0 0 1.5px rgba(79,180,238,0.7)' } : undefined}
              >
                <Foto archivo={foto} lado={160} className="h-[4.5rem] w-full" />
                <div className="px-2 py-1.5">
                  <span className="block truncate text-[9.5px] font-medium text-white">{nombre}</span>
                  <b className="text-[10.5px] text-white">{precio}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Grande>
  );
}

/* ── Apps a medida: la app y lo que pasa en el sistema ────────────────── */
function VentanaApps() {
  const renglones: [string, string, string][] = [
    ['12', 'Yerba 1 kg', '$ 74.400'],
    ['24', 'Aceite 900 ml', '$ 75.600'],
    ['10', 'Arroz 1 kg', '$ 34.300'],
  ];
  const pasos: [string, string, string][] = [
    ['Entró el pedido', 'Desde la app de Almacén Don Pepe', '10:42'],
    ['Stock reservado', '46 unidades · Depósito central', '10:42'],
    ['Factura emitida', 'Factura A 0003-00018422', '10:43'],
    ['Reparto asignado', 'Zona norte · sale hoy', '10:44'],
  ];
  const cifras: [string, string][] = [
    ['312', 'clientes con la app'],
    ['68 %', 'de los pedidos entran por la app'],
    ['14', 'entregas en reparto hoy'],
  ];
  return (
    <Grande titulo="App de pedidos · Distribuidora Norte">
      <div className="flex">
        {/* La app, en el teléfono del cliente. */}
        <div className="flex w-[13.75rem] flex-none items-center justify-center border-r border-white/[0.07] bg-white/[0.025] py-4">
          <Telefono className="h-[19.5rem] w-[10.75rem]">
            <div className="flex h-full flex-col px-3 pt-1 pb-3">
              <p className="text-[9.5px] text-white/50">Hola, Almacén Don Pepe</p>
              <b className="text-[13px] text-white">Tu pedido</b>
              <span className="mt-2 rounded-lg bg-[#1089c6]/20 px-2 py-1.5 text-[9.5px] font-semibold text-[#4fb4ee]">Repetir mi último pedido</span>
              <ul className="mt-2 flex flex-col text-[10px] text-white/80">
                {renglones.map(([cantidad, nombre, importe]) => (
                  <li key={nombre} className="flex items-center gap-1.5 border-b border-white/[0.08] py-1.5">
                    <span className="grid size-[1.125rem] flex-none place-items-center rounded-md bg-white/10 text-[9px] font-semibold text-white">{cantidad}</span>
                    <span className="min-w-0 flex-1 truncate">{nombre}</span>
                    <span className="text-white/55">{importe}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex items-end justify-between pb-2 text-[9.5px] text-white/55">
                Total <b className="text-[15px] leading-none text-white">$ 184.300</b>
              </p>
              <p className="rounded-full bg-[#3dd68c] py-2 text-center text-[10.5px] font-bold text-[#05080f]">Confirmar pedido</p>
            </div>
          </Telefono>
        </div>

        {/* Lo que ese pedido movió en el sistema, sin que nadie lo cargue. */}
        <div className="min-w-0 flex-1 p-3.5">
          <div className="grid grid-cols-3 gap-2">
            {cifras.map(([numero, rotulo]) => (
              <div key={rotulo} className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-2.5">
                <b className="block text-[17px] leading-none tracking-tight text-white">{numero}</b>
                <span className="mt-1.5 block text-[9px] leading-snug text-white/50">{rotulo}</span>
              </div>
            ))}
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <b className="text-[13px] text-white">Pedido #4821 · $ 184.300</b>
            <span className="text-[9px] text-white/45">En tu sistema, sin cargarlo</span>
          </div>
          <ul className="relative mt-2.5 flex flex-col gap-2">
            <span className="absolute top-3 bottom-3 left-[9px] w-px bg-white/15" aria-hidden />
            {pasos.map(([paso, detalle, hora]) => (
              <li key={paso} className="relative flex items-center gap-2.5 rounded-lg bg-white/[0.04] py-1.5 pr-2.5 pl-0">
                <span className="grid size-[19px] flex-none place-items-center rounded-full bg-[#123524] text-[10px] font-bold text-[#3dd68c]">✓</span>
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block text-[10.5px] font-semibold text-white">{paso}</b>
                  <span className="block truncate text-[9px] text-white/50">{detalle}</span>
                </span>
                <span className="flex-none text-[9px] text-white/45">{hora}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Grande>
  );
}

/* ── Valpaq: la operación del día de un reparto ───────────────────────── */
function VentanaValpaq() {
  const rutas: [string, string, number, number][] = [
    ['Zona norte', 'M. Sosa', 92, 108],
    ['Centro', 'L. Paz', 101, 104],
    ['Zona oeste', 'R. Díaz', 74, 96],
    ['Zona sur', 'J. Vera', 88, 102],
  ];
  const origenes: [string, number, string][] = [
    ['Mercado Libre', 812, '#4fb4ee'],
    ['Tiendas online', 304, '#3dd68c'],
    ['Planilla', 104, '#a9defa'],
    ['A mano', 28, '#f5a524'],
  ];
  const novedades: [string, string, string][] = [
    ['Ausente', 'Av. Mitre 1420 · se reprograma', '13:42'],
    ['Dirección incorrecta', 'Calle 12 n.º 380 · avisado a la tienda', '13:20'],
  ];
  return (
    <Grande titulo="Valpaq · Operación de hoy">
      <div className="flex">
        <Lateral marca="Valpaq" items={['Hoy', 'Envíos', 'Rutas', 'Choferes', 'Clientes', 'Liquidaciones']} activo="Hoy" />
        <div className="min-w-0 flex-1 p-3.5">
          <div className="grid grid-cols-4 gap-2">
            <Cifra rotulo="Envíos de hoy" valor="1.248" />
            <Cifra rotulo="Entregados" valor="986" verde />
            <Cifra rotulo="En camino" valor="228" />
            <Cifra rotulo="Con novedad" valor="34" />
          </div>
          <div className="mt-3 grid grid-cols-[1.35fr_1fr] gap-3">
            <div>
              <p className="flex items-baseline justify-between text-[11px] font-semibold text-white">
                Rutas en la calle <span className="text-[9px] font-normal text-white/45">14 choferes</span>
              </p>
              <ul className="mt-1.5 flex flex-col">
                {rutas.map(([zona, chofer, hechas, total]) => (
                  <li key={zona} className="flex items-center gap-2.5 border-b border-white/[0.07] py-[0.4375rem] text-[10px]">
                    <span className="w-[4.75rem] flex-none leading-tight">
                      <b className="block font-semibold text-white">{zona}</b>
                      <span className="text-[8.5px] text-white/45">{chofer}</span>
                    </span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <span className="block h-full rounded-full bg-[#4fb4ee]" style={{ width: `${Math.round((hechas / total) * 100)}%` }} />
                    </span>
                    <span className="w-[3.25rem] flex-none text-right text-white/70">
                      {hechas} / {total}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Por dónde entraron</p>
              <ul className="mt-1.5 flex flex-col gap-1.5">
                {origenes.map(([origen, cantidad, color]) => (
                  <li key={origen} className="flex items-center gap-2 text-[10px] text-white/75">
                    <span className="size-2 flex-none rounded-[3px]" style={{ background: color }} />
                    <span className="flex-1">{origen}</span>
                    <b className="font-semibold text-white">{cantidad}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-3 text-[11px] font-semibold text-white">Novedades</p>
          <ul className="mt-1.5 flex flex-col gap-1.5">
            {novedades.map(([tipo, detalle, hora]) => (
              <li key={tipo} className="flex items-center gap-2.5 rounded-lg bg-white/[0.045] px-2.5 py-1.5 text-[10px]">
                <span className="flex-none rounded-full bg-[#f5a524]/20 px-2 py-0.5 text-[9px] font-semibold text-[#f5a524]">{tipo}</span>
                <span className="min-w-0 flex-1 truncate text-white/65">{detalle}</span>
                <span className="flex-none text-[9px] text-white/40">{hora}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Grande>
  );
}

const VENTANAS = {
  tienda: VentanaTienda,
  gestion: VentanaGestion,
  gestionTablero: VentanaTableroGestion,
  crm: VentanaCrm,
  marketing: VentanaMarketing,
  dashboards: VentanaDashboards,
  consultoria: VentanaConsultoria,
  apps: VentanaApps,
  valpaq: VentanaValpaq,
  pos: VentanaPos,
};

export type ClaveDeVitrina = keyof typeof VENTANAS;

/**
 * La pantalla grande de un servicio y, encima, una chica flotando.
 * `flotante` es una de las pantallas del muro de la portada.
 */
export function Vitrina({ clave, flotante }: { clave: ClaveDeVitrina; flotante: ClaveDePantalla }) {
  const Ventana = VENTANAS[clave];
  const Flotante = PANTALLAS[flotante];
  return (
    <div className="vitrina" aria-hidden>
      <div className="vitrina-ventana">
        <Ventana />
      </div>
      <div className="vitrina-flotante">
        <Flotante />
      </div>
    </div>
  );
}

/**
 * La misma pareja de pantallas, a lo ancho: la cabecera de la página de cada
 * servicio y de cada plataforma. Un bloque de azul con la pantalla grande a
 * tamaño de lectura (se agranda en vez de achicarse) y la chica al costado.
 */
export function VitrinaAncha({ clave, flotante }: { clave: ClaveDeVitrina; flotante: ClaveDePantalla }) {
  const Ventana = VENTANAS[clave];
  const Flotante = PANTALLAS[flotante];
  return (
    <div className="escenario degradado-azul" aria-hidden>
      <div className="escenario-ventana">
        <Ventana />
      </div>
      <div className="escenario-flotante">
        <Flotante />
      </div>
    </div>
  );
}

// Qué pantallas muestra cada servicio y cada plataforma: la grande y la chica
// que flota encima. Las usan la portada y la página de cada uno, para que el
// visitante vea la misma imagen en los dos lugares.
type Pareja = [ClaveDeVitrina, ClaveDePantalla];

export const VITRINA_DE_SERVICIO: Record<string, Pareja> = {
  'e-commerce': ['tienda', 'mayoristaDeLaTienda'],
  'sistemas-de-gestion': ['gestionTablero', 'gestionVentas'],
  'crm-ia': ['crm', 'crmVenta'],
  'marketing-digital': ['marketing', 'mktResultado'],
  'visibilidad-en-tiempo-real': ['dashboards', 'dashAviso'],
  'estudio-de-la-operacion': ['consultoria', 'consPrioridad'],
  'desarrollo-a-medida': ['apps', 'appConectada'],
};

export const VITRINA_DE_PLATAFORMA: Record<string, Pareja> = {
  valtus360: ['gestion', 'tablero'],
  crm: ['crm', 'campana'],
  pos: ['pos', 'posTalles'],
  valpaq: ['valpaq', 'valpaqChofer'],
};
