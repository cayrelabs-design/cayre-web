import type { CSSProperties, ReactNode } from 'react';
import {
  GestionAsistente,
  GestionCanales,
  GestionCompras,
  GestionCuentas,
  GestionFactura,
  GestionRegistro,
  GestionStock,
  GestionTesoreria,
  GestionVentas,
} from './PantallasGestion';
import { CrmAgente, CrmBandeja, CrmCampana, CrmEmbudo, CrmFicha, CrmOrigen, CrmPruebas, CrmVenta } from './PantallasCrm';
import {
  DashAviso,
  DashFuentes,
  DashHoy,
  DashPregunta,
  DashPronostico,
  DashRentabilidad,
  DashReparto,
  DashSensores,
} from './PantallasDashboards';
import {
  ConsAlcance,
  ConsCircuito,
  ConsCosto,
  ConsEquipo,
  ConsMedicion,
  ConsPlan,
  ConsPrioridad,
  ConsSeguimiento,
} from './PantallasConsultoria';
import { PosArqueo, PosCobro, PosPrecios, PosReporte, PosTalles, ValpaqChofer, ValpaqIngreso, ValpaqLiquidacion, ValpaqRutas, ValpaqSeguimiento } from './PantallasPlataformas';
import { AppCliente, AppConectada, AppEquipo, AppProblema, AppPrototipo, AppSistema, AppTienda, AppUso } from './PantallasApps';
import {
  MktBusqueda,
  MktCatalogo,
  MktCreativos,
  MktDiagnostico,
  MktRecompra,
  MktRespuesta,
  MktResultado,
  MktSenal,
} from './PantallasMarketing';

/**
 * El muro de soluciones: la imagen de la portada.
 *
 * Varias pantallas a la vez (una tienda, un chat con un agente de IA, un
 * tablero, un depósito, una campaña…) subiendo y bajando en tres columnas
 * inclinadas. Ninguna manda sobre las otras: lo que se tiene que entender de
 * un vistazo es que Valtus hace todo eso, no un solo tipo de sistema.
 *
 * Cada pantalla está dibujada en código para que parezca software de verdad:
 * su barra de ventana, su menú, sus tablas y sus gráficos, con datos de
 * ejemplo que cierran entre sí (los totales suman). Las únicas imágenes son
 * las fotos de producto de la tienda, el chat y el portal mayorista: fotos
 * libres de uso, anotadas en FOTOS_DE_MUESTRA.md. Ningún dato ni producto es
 * de un cliente.
 *
 * No llevan JavaScript: el movimiento es CSS, y se apaga si el visitante
 * pidió menos movimiento. Para un lector de pantalla el muro no existe
 * (aria-hidden): lo que dice ya está dicho en la lista de servicios.
 */

/** El marco de una pantalla: la barra de arriba (como la de un navegador) y el contenido. */
function Ventana({ titulo, clara, children }: { titulo: string; clara?: boolean; children: ReactNode }) {
  return (
    <div className={clara ? 'pantalla pantalla-clara' : 'pantalla'}>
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

/** Una foto de producto. Decorativa: el texto de al lado ya dice qué es. */
export function Foto({ archivo, lado, className = '' }: { archivo: string; lado: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- miniaturas ya optimizadas, repetidas muchas veces en el muro
    <img
      src={`/muestras/${archivo}.webp`}
      alt=""
      width={lado}
      height={lado}
      loading="lazy"
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}

/** Una tienda online: el listado de una categoría con dos productos. */
function Tienda() {
  const productos = [
    { foto: 'sofa', nombre: 'Sofá Oslo 3 cuerpos', precio: '$ 489.900', marca: 'Envío gratis' },
    { foto: 'butaca', nombre: 'Butaca Nube', precio: '$ 214.500', marca: 'Nuevo' },
  ];
  return (
    <Ventana titulo="oslohome.com.ar/sillones" clara>
      <div className="flex items-center justify-between border-b border-[#e2e6ee] px-3.5 py-2.5">
        <span className="text-[13px] font-extrabold tracking-[0.18em] text-[#0b1020]">OSLO</span>
        <span className="flex gap-3 text-[10px] font-medium text-[#5b6478]">
          <span className="text-[#0b1020]">Sillones</span>
          <span>Mesas</span>
          <span>Deco</span>
        </span>
        <span className="relative grid size-6 place-items-center rounded-full bg-[#0b1020] text-white">
          <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2 3h2l1.4 7h6.4L13 5H5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute -top-1 -right-1 grid size-3.5 place-items-center rounded-full bg-[#1089c6] text-[8px] font-bold">
            2
          </span>
        </span>
      </div>
      <div className="px-3.5 pt-2.5 pb-3.5">
        <div className="flex items-center justify-between text-[10px] text-[#5b6478]">
          <span>
            <b className="font-semibold text-[#0b1020]">Sillones</b> · 24 productos
          </span>
          <span className="rounded-full border border-[#d5dae3] px-2 py-0.5">Más vendidos ▾</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {productos.map((p) => (
            <div key={p.foto}>
              <div className="relative overflow-hidden rounded-lg bg-[#e6e9ef]">
                <Foto archivo={p.foto} lado={210} className="aspect-square w-full" />
                <span className="absolute top-1.5 left-1.5 rounded-full bg-white px-1.5 py-0.5 text-[8.5px] font-semibold text-[#0b1020]">
                  {p.marca}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0b1020]">{p.nombre}</p>
              <p className="mt-0.5 text-[13px] font-bold tracking-tight text-[#0b1020]">{p.precio}</p>
              <p className="text-[9.5px] font-medium text-[#0b7a52]">6 cuotas sin interés</p>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-full bg-[#0b1020] py-2 text-center text-[11px] font-semibold text-white">
          Agregar al carrito
        </p>
      </div>
    </Ventana>
  );
}

/** Un chat de mensajería: el cliente pregunta y el agente de IA responde con el stock real. */
function Chat() {
  const hora = 'ml-2 inline-block translate-y-[3px] text-[8.5px] text-white/45';
  return (
    <div className="pantalla">
      <div className="flex items-center gap-2.5 bg-[#17212b] px-3 py-2.5">
        <span className="grid size-8 flex-none place-items-center rounded-full bg-[#c98a5b] text-[11px] font-bold text-white">
          ML
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12.5px] leading-tight font-semibold text-white">Martina López</span>
          <span className="block text-[10px] text-white/50">en línea</span>
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-[#3dd68c]/15 px-2 py-1 text-[9.5px] font-semibold text-[#3dd68c]">
          <span className="size-1.5 rounded-full bg-[#3dd68c]" />
          IA atendiendo
        </span>
      </div>
      <div className="flex flex-col gap-1.5 bg-[#0b141c] px-3 py-3 text-[11.5px] leading-snug text-white/90">
        <p className="max-w-[86%] self-start rounded-xl rounded-tl-sm bg-[#1f2c38] px-2.5 py-1.5">
          Hola! ¿Tienen el sofá Oslo en gris?
          <span className={hora}>10:41</span>
        </p>
        <div className="max-w-[88%] self-end rounded-xl rounded-tr-sm bg-[#0f5f8c] p-1.5">
          <div className="flex items-center gap-2 rounded-lg bg-black/20 p-1.5">
            <Foto archivo="sofa" lado={80} className="size-10 flex-none rounded-md" />
            <span className="min-w-0">
              <span className="block text-[10.5px] leading-tight font-semibold text-white">Sofá Oslo 3 cuerpos · Gris</span>
              <span className="block text-[10px] text-white/70">$ 489.900 · quedan 14</span>
            </span>
          </div>
          <p className="px-1 pt-1.5 pb-0.5">
            Sí, quedan 14 en gris. ¿Te lo mando mañana?
            <span className={hora}>10:41 ✓✓</span>
          </p>
        </div>
        <p className="max-w-[86%] self-start rounded-xl rounded-tl-sm bg-[#1f2c38] px-2.5 py-1.5">
          Dale, pago por transferencia 🙌
          <span className={hora}>10:42</span>
        </p>
        <p className="max-w-[88%] self-end rounded-xl rounded-tr-sm bg-[#0f5f8c] px-2.5 py-1.5">
          Listo, te armé el pedido #4821.
          <span className="mt-1.5 block rounded-md bg-white/15 py-1 text-center text-[10.5px] font-semibold">
            Ver pedido y pagar
          </span>
        </p>
      </div>
      <div className="flex items-center gap-2 bg-[#17212b] px-3 py-2">
        <span className="flex-1 rounded-full bg-white/[0.07] px-3 py-1.5 text-[10.5px] text-white/40">Escribí un mensaje</span>
        <span className="grid size-6 flex-none place-items-center rounded-full bg-[#1089c6] text-[10px] text-white">➤</span>
      </div>
    </div>
  );
}

/** Un tablero: la venta del día, la semana en barras y las sucursales. */
function Tablero() {
  const semana: [string, number][] = [
    ['L', 46],
    ['M', 58],
    ['M', 51],
    ['J', 72],
    ['V', 64],
    ['S', 90],
    ['D', 38],
  ];
  const sucursales: [string, string, number][] = [
    ['Centro', '$ 3,1 M', 100],
    ['Tienda online', '$ 2,9 M', 93],
    ['Norte', '$ 2,4 M', 77],
  ];
  return (
    <Ventana titulo="Tablero · Hoy 14:32">
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10.5px] text-white/55">Ventas de hoy</p>
            <p className="text-[24px] leading-tight font-bold tracking-tight text-white">$ 8.412.300</p>
          </div>
          <span className="mt-1 rounded-full bg-[#3dd68c]/15 px-2 py-1 text-[10px] font-semibold text-[#3dd68c]">
            ▲ 12 % vs. ayer
          </span>
        </div>
        <div className="relative mt-3 h-[5.25rem]">
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="border-t border-dashed border-white/[0.08]" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-end gap-2 px-1">
            {semana.map(([dia, alto], i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[3px]"
                style={{ height: `${alto}%`, background: i === 5 ? '#4fb4ee' : 'rgba(255,255,255,0.16)' }}
                title={dia}
              />
            ))}
          </div>
        </div>
        <div className="mt-1 flex gap-2 px-1 text-center text-[9px] text-white/40">
          {semana.map(([dia], i) => (
            <span key={i} className="flex-1">
              {dia}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            ['Pedidos', '312'],
            ['Ticket prom.', '$ 26.960'],
            ['Caja', 'Al día'],
          ].map(([rotulo, valor]) => (
            <span key={rotulo} className="rounded-lg bg-white/[0.06] px-2 py-1.5">
              <span className="block text-[9px] text-white/50">{rotulo}</span>
              <b className={`block text-[11.5px] ${valor === 'Al día' ? 'text-[#3dd68c]' : 'text-white'}`}>{valor}</b>
            </span>
          ))}
        </div>
        <ul className="mt-3 flex flex-col gap-1.5 text-[10.5px] text-white/75">
          {sucursales.map(([nombre, monto, ancho]) => (
            <li key={nombre} className="grid grid-cols-[5.25rem_1fr_auto] items-center gap-2">
              <span>{nombre}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-[#4fb4ee]" style={{ width: `${ancho}%` }} />
              </span>
              <b className="text-white">{monto}</b>
            </li>
          ))}
        </ul>
      </div>
    </Ventana>
  );
}

/** El depósito: la app del operario, con un pedido que se va armando con el escáner. */
function Deposito() {
  const renglones: { lugar: string; nombre: string; sku: string; cantidad: string; listo: boolean }[] = [
    { lugar: 'A-12-03', nombre: 'Remera básica blanca · M', sku: 'RB-0012-M', cantidad: '4', listo: true },
    { lugar: 'C-03-01', nombre: 'Jean recto azul · 42', sku: 'JR-0340-42', cantidad: '2', listo: true },
    { lugar: 'F-21-02', nombre: 'Buzo canguro gris · L', sku: 'BC-0077-L', cantidad: '1', listo: false },
  ];
  return (
    <Ventana titulo="Depósito · Preparación">
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Pedido #4821</p>
          <span className="rounded-full bg-[#f5a524]/15 px-2 py-0.5 text-[9.5px] font-semibold text-[#f5a524]">
            En preparación
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[9.5px] text-white/50">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-2/3 rounded-full bg-[#3dd68c]" />
          </span>
          2 de 3
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {renglones.map((r) => (
            <li
              key={r.sku}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2"
              style={
                r.listo
                  ? { background: 'rgba(255,255,255,0.06)' }
                  : { background: 'rgba(79,180,238,0.12)', boxShadow: 'inset 0 0 0 1px rgba(79,180,238,0.55)' }
              }
            >
              <span className="rounded-md bg-black/30 px-1.5 py-1 font-mono text-[9.5px] font-medium text-[#4fb4ee]">
                {r.lugar}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-medium text-white">{r.nombre}</span>
                <span className="block font-mono text-[9px] text-white/45">{r.sku}</span>
              </span>
              <b className="text-[11px] text-white">× {r.cantidad}</b>
              <span
                className="grid size-4 flex-none place-items-center rounded-full text-[9px] font-bold"
                style={r.listo ? { background: '#3dd68c', color: '#05080f' } : { border: '1.5px solid rgba(255,255,255,0.4)' }}
              >
                {r.listo ? '✓' : ''}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-7 items-stretch gap-[2px] opacity-80">
            {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2].map((ancho, i) => (
              <span key={i} className="bg-white" style={{ width: ancho }} />
            ))}
          </div>
          <p className="flex-1 rounded-full bg-[#1089c6] py-2 text-center text-[11px] font-semibold text-white">
            Escanear producto
          </p>
        </div>
      </div>
    </Ventana>
  );
}

/** Una campaña: lo invertido, lo vendido y de qué canal vino cada venta. */
function Campana() {
  const canales: [string, string, string, number][] = [
    ['#e1306c', 'Instagram · Invierno', '$ 1.420.000', 100],
    ['#4285f4', 'Google · Búsqueda', '$ 1.090.000', 77],
    ['#8b5cf6', 'Remarketing', '$ 670.000', 47],
  ];
  return (
    <Ventana titulo="Campañas · Últimos 30 días">
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="grid grid-cols-[1fr_1.2fr_0.62fr] gap-1.5">
          {[
            ['Inversión', '$ 420.000'],
            ['Ventas', '$ 3.180.000'],
            ['Pedidos', '118'],
          ].map(([rotulo, valor], i) => (
            <span key={rotulo} className="rounded-lg bg-white/[0.06] px-2 py-1.5">
              <span className="block text-[9px] text-white/50">{rotulo}</span>
              <b className={`block text-[11px] whitespace-nowrap ${i === 1 ? 'text-[#3dd68c]' : 'text-white'}`}>{valor}</b>
            </span>
          ))}
        </div>
        <svg viewBox="0 0 260 96" className="mt-3 w-full" fill="none">
          <path d="M0 16 H260 M0 40 H260 M0 64 H260 M0 88 H260" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          <path d="M0 74 C30 70 46 58 72 55 S116 36 144 39 S196 16 260 8 V88 H0Z" fill="url(#relleno-campana)" />
          <path d="M0 74 C30 70 46 58 72 55 S116 36 144 39 S196 16 260 8" stroke="#4fb4ee" strokeWidth="2.25" strokeLinecap="round" />
          <path d="M0 82 C40 80 80 79 130 77 S210 74 260 72" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="196" cy="20" r="3.5" fill="#05080f" stroke="#4fb4ee" strokeWidth="2" />
          <defs>
            <linearGradient id="relleno-campana" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#4fb4ee" stopOpacity="0.3" />
              <stop offset="1" stopColor="#4fb4ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <div className="flex justify-between text-[9px] text-white/40">
          <span>1 jun</span>
          <span>10 jun</span>
          <span>20 jun</span>
          <span>30 jun</span>
        </div>
        <ul className="mt-3 flex flex-col gap-1.5 text-[10.5px] text-white/75">
          {canales.map(([color, nombre, monto, ancho]) => (
            <li key={nombre}>
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: color }} />
                  {nombre}
                </span>
                <b className="text-white">{monto}</b>
              </span>
              <span className="mt-1 block h-1 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full" style={{ width: `${ancho}%`, background: color }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Ventana>
  );
}

/** Una automatización: los pasos que se encadenan solos, con lo que tardó cada uno. */
function Automatizacion() {
  const pasos: [string, string, string, string][] = [
    ['#1089c6', 'Entra un pedido', 'Tienda online', '0,2 s'],
    ['#0b7a52', 'Se reserva el stock', 'Depósito Central', '0,4 s'],
    ['#7c3aed', 'Sale la factura', 'Factura B · ARCA', '1,1 s'],
    ['#1fa855', 'Se avisa al cliente', 'WhatsApp', '0,6 s'],
  ];
  return (
    <Ventana titulo="Automatizaciones · Pedido web" clara>
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-[#0b1020]">Pedido web → entrega</p>
          <span className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#0b7a52]">
            Activa
            <span className="flex h-3.5 w-6 items-center justify-end rounded-full bg-[#0b7a52] px-0.5">
              <span className="size-2.5 rounded-full bg-white" />
            </span>
          </span>
        </div>
        <ol className="relative mt-2.5 flex flex-col gap-1.5">
          <span className="absolute top-4 bottom-4 left-[1.0625rem] w-px bg-[#c5ccd8]" aria-hidden />
          {pasos.map(([color, titulo, detalle, tiempo]) => (
            <li
              key={titulo}
              className="relative flex items-center gap-2.5 rounded-lg bg-white px-2 py-1.5 shadow-[0_1px_0_rgba(11,16,32,0.08)]"
            >
              <span className="grid size-[1.375rem] flex-none place-items-center rounded-md text-[10px] font-bold text-white" style={{ background: color }}>
                ✓
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11.5px] leading-tight font-semibold text-[#0b1020]">{titulo}</span>
                <span className="block text-[9.5px] text-[#5b6478]">{detalle}</span>
              </span>
              <span className="font-mono text-[9px] text-[#5b6478]">{tiempo}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 flex items-center gap-1.5 text-[10px] text-[#5b6478]">
          <span className="size-1.5 rounded-full bg-[#0b7a52]" />
          312 pedidos hoy · sin errores
        </p>
      </div>
    </Ventana>
  );
}

/** Lo que la tienda hace para vender más: el carrito que volvió y las herramientas prendidas. */
function Promociones() {
  const herramientas: [string, string, string, string][] = [
    ['#1089c6', '%', 'Cupón BIENVENIDA10', '10 % en la primera compra · 38 usos'],
    ['#7c3aed', '6', 'Cuotas sin interés', 'Promoción bancaria · hasta el domingo'],
    ['#0b7a52', '@', 'Novedades de invierno', 'Enviado a 2.140 contactos'],
  ];
  return (
    <Ventana titulo="Tienda · Vender más" clara>
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="rounded-xl bg-[#0b1020] p-3 text-white">
          <p className="flex items-center justify-between text-[9.5px] text-white/60">
            Carrito abandonado
            <span className="rounded-full bg-[#3dd68c]/15 px-1.5 py-0.5 font-semibold text-[#3dd68c]">Recuperado</span>
          </p>
          <div className="mt-2 flex items-center gap-2.5">
            <Foto archivo="sofa" lado={64} className="size-9 flex-none rounded-md" />
            <span className="min-w-0 flex-1">
              <span className="block text-[11.5px] leading-tight font-semibold">Sofá Oslo 3 cuerpos</span>
              <span className="block text-[9.5px] text-white/55">Le llegó el recordatorio y volvió</span>
            </span>
            <b className="text-[12px] whitespace-nowrap">$ 489.900</b>
          </div>
        </div>
        <ul className="mt-2 flex flex-col gap-1.5">
          {herramientas.map(([color, signo, titulo, detalle]) => (
            <li
              key={titulo}
              className="flex items-center gap-2.5 rounded-lg bg-white px-2 py-1.5 shadow-[0_1px_0_rgba(11,16,32,0.08)]"
            >
              <span className="grid size-[1.375rem] flex-none place-items-center rounded-md text-[10px] font-bold text-white" style={{ background: color }}>
                {signo}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11.5px] leading-tight font-semibold text-[#0b1020]">{titulo}</span>
                <span className="block text-[9.5px] text-[#5b6478]">{detalle}</span>
              </span>
              <span className="flex h-3.5 w-6 flex-none items-center justify-end rounded-full bg-[#0b7a52] px-0.5">
                <span className="size-2.5 rounded-full bg-white" />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 flex items-center gap-1.5 text-[10px] text-[#5b6478]">
          <span className="size-1.5 rounded-full bg-[#0b7a52]" />
          14 carritos recuperados este mes
        </p>
      </div>
    </Ventana>
  );
}

/** El panel de visitas de la tienda: cuánta gente entra, de dónde llega y cómo sale en Google. */
function Visitas() {
  const origenes: [string, string, string, number][] = [
    ['#4285f4', 'Google', '3.873', 100],
    ['#e1306c', 'Instagram', '2.358', 61],
    ['#4fb4ee', 'Directo', '1.431', 37],
    ['#25d366', 'WhatsApp', '758', 20],
  ];
  return (
    <Ventana titulo="Panel · Visitas del mes">
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="grid grid-cols-[1fr_1.2fr_0.72fr] gap-1.5">
          {[
            ['Visitas', '8.420'],
            ['Desde Google', '3.873'],
            ['Pedidos', '118'],
          ].map(([rotulo, valor], i) => (
            <span key={rotulo} className="rounded-lg bg-white/[0.06] px-2 py-1.5">
              <span className="block text-[9px] text-white/50">{rotulo}</span>
              <b className={`block text-[11px] whitespace-nowrap ${i === 1 ? 'text-[#3dd68c]' : 'text-white'}`}>{valor}</b>
            </span>
          ))}
        </div>
        <svg viewBox="0 0 260 72" className="mt-3 w-full" fill="none">
          <path d="M0 12 H260 M0 36 H260 M0 60 H260" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          <path d="M0 56 C30 54 46 46 72 44 S116 30 144 32 S196 14 260 8 V66 H0Z" fill="url(#relleno-visitas)" />
          <path d="M0 56 C30 54 46 46 72 44 S116 30 144 32 S196 14 260 8" stroke="#4fb4ee" strokeWidth="2.25" strokeLinecap="round" />
          <defs>
            <linearGradient id="relleno-visitas" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#4fb4ee" stopOpacity="0.3" />
              <stop offset="1" stopColor="#4fb4ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <p className="mt-2.5 text-[9px] font-semibold tracking-[0.08em] text-white/45 uppercase">De dónde llegan</p>
        <ul className="mt-1.5 flex flex-col gap-1.5 text-[10.5px] text-white/75">
          {origenes.map(([color, nombre, visitas, ancho]) => (
            <li key={nombre} className="grid grid-cols-[4.25rem_1fr_2.25rem] items-center gap-2">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full" style={{ background: color }} />
                {nombre}
              </span>
              <span className="block h-1 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full" style={{ width: `${ancho}%`, background: color }} />
              </span>
              <b className="text-right text-white">{visitas}</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center justify-between rounded-lg bg-white/[0.06] px-2 py-1.5 text-[10px] text-white/70">
          <span>“sofá 3 cuerpos” en Google</span>
          <b className="text-[#3dd68c]">Puesto 3 ↑ 2</b>
        </p>
      </div>
    </Ventana>
  );
}

/** El seguimiento: el mapa con el reparto en camino y el dato que ve el cliente. */
function Seguimiento() {
  return (
    <Ventana titulo="Seguimiento · Reparto 07">
      <svg viewBox="0 0 280 150" className="block w-full" fill="none">
        <rect width="280" height="150" fill="#101b2f" />
        {/* Manzanas: la trama de calles. */}
        <path
          d="M0 30 H280 M0 62 H280 M0 96 H280 M0 126 H280 M38 0 V150 M84 0 V150 M132 0 V150 M178 0 V150 M226 0 V150"
          stroke="#1c2a44"
          strokeWidth="5"
        />
        {/* Una avenida en diagonal, una plaza y el río. */}
        <path d="M-10 140 L290 20" stroke="#24365a" strokeWidth="8" />
        <rect x="90" y="68" width="36" height="22" rx="3" fill="#15402f" />
        <path d="M200 150 C212 120 250 112 290 96 V150 Z" fill="#12355a" />
        {/* El recorrido: lo hecho, en pleno; lo que falta, punteado. */}
        <path d="M38 126 H132 V96 H178" stroke="#4fb4ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M178 96 V62 H226 V30" stroke="#4fb4ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 6" />
        <circle cx="38" cy="126" r="4.5" fill="#fff" />
        <circle cx="132" cy="126" r="3" fill="#3dd68c" />
        <circle cx="132" cy="96" r="3" fill="#3dd68c" />
        <circle cx="178" cy="96" r="11" fill="#4fb4ee" fillOpacity="0.25" className="respirar" />
        <circle cx="178" cy="96" r="6" fill="#4fb4ee" stroke="#fff" strokeWidth="2" />
        <path d="M226 30 l-6 -12 a6.7 6.7 0 1 1 12 0 Z" fill="#ff6b4a" />
        <circle cx="226" cy="15" r="2.4" fill="#fff" />
        <g fill="#6f7f9f" fontSize="6.5" className="font-sans">
          <text x="44" y="57">Av. Rivadavia</text>
          <text x="142" y="121">Gaona</text>
        </g>
      </svg>
      <div className="flex items-center gap-2.5 px-3.5 py-3">
        <span className="grid size-8 flex-none place-items-center rounded-full bg-[#1089c6] text-[11px] font-bold text-white">D</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] leading-tight font-semibold text-white">Llega 14:32 · en 12 min</span>
          <span className="block text-[10px] text-white/55">Diego · entrega 3 de 8</span>
        </span>
        <span className="rounded-full bg-[#3dd68c]/15 px-2 py-1 text-[9.5px] font-semibold text-[#3dd68c]">En camino</span>
      </div>
    </Ventana>
  );
}

/** La caja: una venta en el mostrador, lista para cobrar y facturar. */
function Caja() {
  const renglones: [string, string, string][] = [
    ['2', 'Remera básica blanca', '$ 37.800'],
    ['1', 'Jean recto azul', '$ 48.900'],
    ['1', 'Medias pack × 3', '$ 9.500'],
  ];
  return (
    <Ventana titulo="Punto de venta · Caja 2">
      <div className="px-3.5 pt-3 pb-3.5">
        <ul className="flex flex-col text-[11px] text-white/80">
          {renglones.map(([cantidad, nombre, importe]) => (
            <li key={nombre} className="flex items-center gap-2 border-b border-white/[0.08] py-1.5">
              <span className="grid size-5 flex-none place-items-center rounded-md bg-white/10 text-[10px] font-semibold text-white">
                {cantidad}
              </span>
              <span className="flex-1">{nombre}</span>
              <b className="font-medium text-white">{importe}</b>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-end justify-between">
          <span className="text-[10px] text-white/50">
            Total · 4 artículos
            <span className="block">IVA incluido</span>
          </span>
          <span className="text-[22px] leading-none font-bold tracking-tight text-white">$ 96.200</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[10px] font-semibold">
          <span className="rounded-lg bg-white/[0.07] py-1.5 text-white/70">Efectivo</span>
          <span className="rounded-lg bg-[#1089c6]/20 py-1.5 text-[#4fb4ee] shadow-[inset_0_0_0_1px_rgba(79,180,238,0.6)]">
            Tarjeta
          </span>
          <span className="rounded-lg bg-white/[0.07] py-1.5 text-white/70">QR</span>
        </div>
        <p className="mt-2.5 rounded-full bg-[#3dd68c] py-2 text-center text-[11.5px] font-bold text-[#05080f]">
          Cobrar $ 96.200
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-[9.5px] text-white/50">
          <span className="grid size-3 place-items-center rounded-full bg-[#3dd68c] text-[7px] font-bold text-[#05080f]">✓</span>
          Factura B 0019-00012880 · emitida al cobrar
        </p>
      </div>
    </Ventana>
  );
}

type DatosDePortal = {
  url: string;
  cliente: string;
  disponible: string;
  /** foto, producto, precio mayorista, cantidad */
  renglones: [string, string, string, string][];
  unidades: string;
  total: string;
  /** Qué pasa al confirmar. Solo donde suma decirlo. */
  nota?: string;
};

/** Un portal mayorista: el cliente arma su pedido solo, contra su cuenta corriente. */
function PortalMayorista({ url, cliente, disponible, renglones, unidades, total, nota }: DatosDePortal) {
  return (
    <Ventana titulo={url}>
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">{cliente}</p>
          <span className="text-right text-[9px] leading-tight text-white/50">
            Cuenta corriente
            <b className="block text-[10.5px] text-[#3dd68c]">{disponible} disponible</b>
          </span>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {renglones.map(([foto, nombre, precio, cantidad]) => (
            <li key={foto} className="flex items-center gap-2.5 rounded-lg bg-white/[0.06] p-1.5">
              <Foto archivo={foto} lado={80} className="size-9 flex-none rounded-md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-medium text-white">{nombre}</span>
                <span className="block text-[9.5px] text-white/50">{precio}</span>
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-black/30 px-1.5 py-1 text-[10px] text-white/60">
                −<b className="min-w-4 text-center text-white">{cantidad}</b>+
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 flex items-center justify-between text-[10.5px] text-white/55">
          <span>{unidades}</span>
          <b className="text-[14px] tracking-tight text-white">{total}</b>
        </div>
        <p className="mt-2 rounded-full bg-white py-2 text-center text-[11.5px] font-semibold text-[#0b1020]">
          Confirmar pedido
        </p>
        {nota ? <p className="mt-2 text-center text-[9px] leading-tight text-white/50">{nota}</p> : null}
      </div>
    </Ventana>
  );
}

/** El del muro de la portada: una distribuidora de indumentaria. */
function Mayorista() {
  return (
    <PortalMayorista
      url="portal.tuempresa.com.ar/pedido"
      cliente="Distribuidora Norte"
      disponible="$ 1.240.000"
      renglones={[
        ['remera', 'Remera básica · curva completa', '$ 6.300 c/u', '60'],
        ['jean', 'Jean recto azul', '$ 16.300 c/u', '24'],
        ['buzo', 'Buzo canguro', '$ 12.900 c/u', '36'],
      ]}
      unidades="120 unidades"
      total="$ 1.233.600"
    />
  );
}

/**
 * El que acompaña a la tienda en E-commerce: la MISMA empresa de la pantalla
 * grande (OSLO) vendiéndole a un comercio, con los mismos productos a precio
 * mayorista. Es lo que dice el titular: público y mayoristas, un solo sistema.
 * Las cuentas cierran: 2 × 342.900 + 4 × 149.900 + 6 × 48.200 = 1.574.600.
 */
function MayoristaDeLaTienda() {
  return (
    <PortalMayorista
      url="oslohome.com.ar/mayoristas"
      cliente="Casa Alba Deco"
      disponible="$ 2.150.000"
      renglones={[
        ['sofa', 'Sofá Oslo 3 cuerpos', '$ 342.900 c/u', '2'],
        ['butaca', 'Butaca Nube', '$ 149.900 c/u', '4'],
        ['lampara', 'Lámpara Ananá', '$ 48.200 c/u', '6'],
      ]}
      unidades="12 unidades · precio mayorista"
      total="$ 1.574.600"
      nota="Al confirmar se reserva el stock y sale la factura."
    />
  );
}

// Tres columnas. Cada una mezcla rubros a propósito: ninguna "es" una cosa.
const COLUMNAS: { piezas: ReactNode[]; segundos: number; alReves?: boolean }[] = [
  { piezas: [<Tablero key="t" />, <Seguimiento key="s" />, <Deposito key="d" />], segundos: 54 },
  { piezas: [<Tienda key="t" />, <Chat key="c" />, <Caja key="j" />], segundos: 66, alReves: true },
  { piezas: [<Campana key="m" />, <Automatizacion key="a" />, <Mayorista key="p" />], segundos: 60 },
];

export function MuroDeSoluciones({ className = '' }: { className?: string }) {
  return (
    <div className={`muro ${className}`} aria-hidden>
      <div className="muro-plano">
        {COLUMNAS.map((columna, i) => (
          <div
            key={i}
            className="muro-columna"
            style={
              {
                animationDuration: `${columna.segundos}s`,
                animationDirection: columna.alReves ? 'reverse' : 'normal',
              } as CSSProperties
            }
          >
            {/* Tres copias seguidas: la columna avanza un tercio y vuelve a
                empezar sin que se note el corte. */}
            {[0, 1, 2].map((copia) => (
              <div key={copia} className="muro-tanda">
                {columna.piezas}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Las mismas pantallas, sueltas, para acompañar a un servicio o a una
// plataforma cuando se abre.
export const PANTALLAS = {
  tienda: Tienda,
  chat: Chat,
  tablero: Tablero,
  deposito: Deposito,
  campana: Campana,
  automatizacion: Automatizacion,
  seguimiento: Seguimiento,
  caja: Caja,
  mayorista: Mayorista,
  mayoristaDeLaTienda: MayoristaDeLaTienda,
  promociones: Promociones,
  visitas: Visitas,
  gestionStock: GestionStock,
  gestionVentas: GestionVentas,
  gestionCuentas: GestionCuentas,
  gestionTesoreria: GestionTesoreria,
  gestionFactura: GestionFactura,
  gestionRegistro: GestionRegistro,
  gestionCanales: GestionCanales,
  gestionCompras: GestionCompras,
  gestionAsistente: GestionAsistente,
  crmBandeja: CrmBandeja,
  crmAgente: CrmAgente,
  crmVenta: CrmVenta,
  crmFicha: CrmFicha,
  crmPruebas: CrmPruebas,
  crmEmbudo: CrmEmbudo,
  crmCampana: CrmCampana,
  crmOrigen: CrmOrigen,
  mktResultado: MktResultado,
  mktDiagnostico: MktDiagnostico,
  mktSenal: MktSenal,
  mktCatalogo: MktCatalogo,
  mktCreativos: MktCreativos,
  mktRespuesta: MktRespuesta,
  mktRecompra: MktRecompra,
  mktBusqueda: MktBusqueda,
  dashHoy: DashHoy,
  dashFuentes: DashFuentes,
  dashAviso: DashAviso,
  dashPregunta: DashPregunta,
  dashRentabilidad: DashRentabilidad,
  dashPronostico: DashPronostico,
  dashReparto: DashReparto,
  dashSensores: DashSensores,
  consCircuito: ConsCircuito,
  consMedicion: ConsMedicion,
  consCosto: ConsCosto,
  consPrioridad: ConsPrioridad,
  consPlan: ConsPlan,
  consEquipo: ConsEquipo,
  consAlcance: ConsAlcance,
  consSeguimiento: ConsSeguimiento,
  appProblema: AppProblema,
  appPrototipo: AppPrototipo,
  appConectada: AppConectada,
  appCliente: AppCliente,
  appEquipo: AppEquipo,
  appSistema: AppSistema,
  appTienda: AppTienda,
  appUso: AppUso,
  posCobro: PosCobro,
  posTalles: PosTalles,
  posArqueo: PosArqueo,
  posPrecios: PosPrecios,
  posReporte: PosReporte,
  valpaqIngreso: ValpaqIngreso,
  valpaqRutas: ValpaqRutas,
  valpaqChofer: ValpaqChofer,
  valpaqSeguimiento: ValpaqSeguimiento,
  valpaqLiquidacion: ValpaqLiquidacion,
};

export type ClaveDePantalla = keyof typeof PANTALLAS;
