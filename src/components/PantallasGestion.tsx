import type { ReactNode } from 'react';

/**
 * Las pantallas de muestra de Sistemas de gestión.
 *
 * Son un tablero de administración moderno (menú lateral con íconos, tarjetas
 * redondeadas, gráficos de área con trama de puntos, una dona, barras de
 * colores) llevado a los colores de Valtus: fondo azul noche, azul y celeste
 * de marca, y verde, ámbar y coral solo para estados.
 *
 * Hay una grande (el tablero entero, para la cabecera de la página) y nueve
 * chicas: canales, stock, compras, ventas y caja, facturación, cuentas
 * corrientes, tesorería, asistente y registro de movimientos. A propósito no
 * están armadas todas igual (una es una conversación, otra una lista de
 * barras, otra un comprobante): si se repite la composición, cansa.
 *
 * Como el resto de las pantallas del sitio, están dibujadas en código y los
 * datos son de ejemplo, pero cierran entre sí: el mismo pedido #4821 de
 * $ 1.574.600 aparece en la factura y en la cuenta corriente, los canales
 * suman las ventas del mes y las cuentas suman el disponible. Ningún dato es
 * de un cliente.
 */

export const AZUL = '#1089c6';
export const CELESTE = '#4fb4ee';
export const HIELO = '#a9defa';
export const VERDE = '#3dd68c';
export const AMBAR = '#f5a524';
export const CORAL = '#ff8a70';
export const DEGRADADO = `linear-gradient(90deg, ${AZUL}, ${CELESTE})`;
// El fondo de toda pantalla: azul noche con un resplandor arriba a la derecha.
const FONDO = `radial-gradient(120% 70% at 85% -10%, rgba(16,137,198,0.34), transparent 62%), radial-gradient(90% 60% at 0% 110%, rgba(79,180,238,0.12), transparent 60%), #060c18`;

// Íconos de línea, en una grilla de 16.
const TRAZOS = {
  tablero: 'M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z',
  ventas: 'M2 3h2l1.4 7h6.4L13 5H5M6 13h.01M11 13h.01',
  stock: 'M2.5 5 8 2.5 13.5 5v6L8 13.5 2.5 11zM2.5 5 8 7.5 13.5 5M8 7.5v6',
  compras: 'M3.5 5.5h9l-.7 8H4.2zM6 5.5V4a2 2 0 0 1 4 0v1.5',
  caja: 'M2.5 4.5h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-10zM10.5 8.5h3M2.5 4.5 10 2.5v2',
  tesoreria: 'M2 6 8 2.5 14 6M3 6.5v5M6.3 6.5v5M9.7 6.5v5M13 6.5v5M2 13h12',
  factura: 'M4 2.5h6l2.5 2.5v8.5H4zM10 2.5V5h2.5M6 8h4M6 10.5h4',
  clientes: 'M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 13.5c.6-2.3 2.6-3.5 5-3.5s4.4 1.2 5 3.5',
  reportes: 'M2.5 13.5h11M4.5 11V7.5M8 11V4M11.5 11V6',
  camion: 'M1.5 4h8v6.5h-8zM9.5 6.5h3l2 2v2h-5M4 12.6a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zM12 12.6a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z',
  reloj: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 4.8V8l2 1.3',
  candado: 'M4 7.5h8v6H4zM5.8 7.5V5.5a2.2 2.2 0 0 1 4.4 0v2',
  sube: 'M3 11 7 7l2.5 2.5L13 5M9.5 5H13v3.5',
  tienda: 'M2.5 6.5 3.5 3h9l1 3.5M3 6.5v6.5h10V6.5M2.5 6.5a1.8 1.8 0 0 0 3.6 0 1.9 1.9 0 0 0 3.8 0 1.8 1.8 0 0 0 3.6 0M6.5 13v-3h3v3',
  campana: 'M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3zM6.8 14h2.4',
  buscar: 'M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.5 10.5 13.5 13.5',
  chispa: 'M7 2.5 8.3 6.2 12 7.5 8.3 8.8 7 12.5 5.7 8.8 2 7.5 5.7 6.2zM12.5 10.5v3M11 12h3',
  tilde: 'M3.5 8.5 6.5 11.5 12.5 4.5',
  enviar: 'M8 13V3.5M4 7.5l4-4 4 4',
  mensaje: 'M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z',
  foto: 'M3 4.5h10v8H3zM5.5 4.5 6.5 3h3l1 1.5M8 10.3a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z',
  megafono: 'M2.5 6.5v3h2l5 3v-9l-5 3zM11.8 6.3a2.4 2.4 0 0 1 0 3.4',
  llama: 'M8 14c2.5 0 4-1.7 4-4 0-2-1.2-3-2-4.5-.3 1-1 1.6-1.6 1.8C8.6 5.5 8 3.5 6.5 2.5 6.6 4.5 4 6.5 4 10c0 2.3 1.5 4 4 4z',
  onda: 'M2.5 8v0M4.5 6v4M6.5 4v8M8.5 6.5v3M10.5 5v6M12.5 7v2',
} as const;

export type ClaveDeTrazo = keyof typeof TRAZOS;

export function Trazo({ icono, className = 'size-3.5' }: { icono: ClaveDeTrazo; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d={TRAZOS[icono]} />
    </svg>
  );
}

/** El marco de la ventana: la barra de arriba y el fondo azul noche. */
export function Marco({ titulo, grande, children }: { titulo: string; grande?: boolean; children: ReactNode }) {
  return (
    <div className={grande ? 'pantalla pantalla-grande' : 'pantalla'} style={{ background: FONDO }}>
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

/** Una tarjeta: el bloque redondeado sobre el que va todo. */
export function Tarjeta({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-[10px] border border-white/[0.08] bg-white/[0.04] ${className}`}>{children}</div>;
}

/** Un ícono en su ficha de color. */
export function Ficha({ color, icono, className = 'size-6' }: { color: string; icono: ClaveDeTrazo; className?: string }) {
  return (
    <span
      className={`grid flex-none place-items-center rounded-md ${className}`}
      style={{ color, background: `${color}22`, boxShadow: `inset 0 0 0 1px ${color}45` }}
    >
      <Trazo icono={icono} className="size-[58%]" />
    </span>
  );
}

/** Una etiqueta de estado. */
export function Pastilla({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span
      className="rounded-full px-1.5 py-0.5 text-[8.5px] leading-none font-semibold whitespace-nowrap"
      style={{ color, background: `${color}24`, boxShadow: `inset 0 0 0 1px ${color}40` }}
    >
      {children}
    </span>
  );
}

/** Una barra partida en tramos de color, cada uno del ancho de su peso. */
export function Tramos({ partes, className = 'h-1.5' }: { partes: [string, number][]; className?: string }) {
  return (
    <span className={`flex gap-[3px] ${className}`}>
      {partes.map(([color, peso]) => (
        <span key={color} className="rounded-full" style={{ background: color, flexGrow: peso, flexBasis: 0 }} />
      ))}
    </span>
  );
}

/** El botón principal de cada pantalla: el degradado de marca. */
export function Boton({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`block rounded-full text-center font-semibold text-white shadow-[0_8px_18px_-8px_rgba(16,137,198,0.9)] ${className}`}
      style={{ background: DEGRADADO }}
    >
      {children}
    </span>
  );
}

/* ══ La pantalla grande: el tablero ══════════════════════════════════════ */

export function VentanaTableroGestion() {
  const menu: [ClaveDeTrazo, string][] = [
    ['tablero', 'Tablero'],
    ['ventas', 'Ventas'],
    ['stock', 'Stock'],
    ['compras', 'Compras'],
    ['caja', 'Caja'],
    ['tesoreria', 'Tesorería'],
    ['factura', 'Facturación'],
    ['clientes', 'Clientes'],
    ['reportes', 'Reportes'],
  ];
  // Suman las ventas del mes: 71,2 + 58,0 + 39,3 + 18,7 = 187,2.
  const canales: [string, ClaveDeTrazo, string, string, string, number][] = [
    [AZUL, 'tienda', 'Local Centro', '38 % de las ventas', '$ 71,2 M', 38],
    [CELESTE, 'ventas', 'Tienda online', '31 % de las ventas', '$ 58,0 M', 31],
    [VERDE, 'tienda', 'Local Norte', '21 % de las ventas', '$ 39,3 M', 21],
    [AMBAR, 'clientes', 'Mayoristas', '10 % de las ventas', '$ 18,7 M', 10],
  ];
  // La dona de cobranzas: cobrado, por cobrar y vencido.
  const vuelta = 2 * Math.PI * 25;
  const partesDeLaDona: [string, number][] = [
    [CELESTE, 84],
    [AMBAR, 11],
    [CORAL, 5],
  ];
  // Cada arco: su color, su largo y desde dónde arranca (lo que suman los anteriores).
  const dona = partesDeLaDona.map(([color, parte], i) => ({
    color,
    largo: (parte / 100) * vuelta,
    desde: (partesDeLaDona.slice(0, i).reduce((suma, [, p]) => suma + p, 0) / 100) * vuelta,
  }));

  return (
    <Marco grande titulo="Gestión · Tablero">
      <div className="flex">
        {/* ── El menú ── */}
        <div className="flex w-[6.75rem] flex-none flex-col border-r border-white/[0.07] bg-black/25 p-2">
          <p className="mb-2.5 flex items-center gap-1.5 px-1 pt-0.5 text-[10.5px] font-bold text-white">
            <span className="grid size-[1.125rem] place-items-center rounded-md text-[8.5px]" style={{ background: DEGRADADO }}>
              V
            </span>
            Gestión
          </p>
          {menu.map(([icono, nombre], i) => (
            <span
              key={nombre}
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-[0.28rem] text-[9.5px] ${
                i === 0 ? 'bg-white/[0.09] font-semibold text-white shadow-[inset_0_0_0_1px_rgba(79,180,238,0.4)]' : 'text-white/55'
              }`}
            >
              <span className={i === 0 ? 'text-[#4fb4ee]' : ''}>
                <Trazo icono={icono} className="size-3" />
              </span>
              {nombre}
            </span>
          ))}
          <p className="mt-3 mb-1 px-1.5 text-[7.5px] font-semibold tracking-[0.1em] text-white/35 uppercase">Sucursales</p>
          {[
            [AZUL, 'Centro'],
            [VERDE, 'Norte'],
            [CELESTE, 'Tienda online'],
          ].map(([color, nombre]) => (
            <span key={nombre} className="flex items-center gap-1.5 px-1.5 py-[0.2rem] text-[9px] text-white/55">
              <span className="size-1.5 rounded-full" style={{ background: color }} />
              {nombre}
            </span>
          ))}
          <span className="mt-auto flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-1.5 py-1.5">
            <span className="grid size-5 flex-none place-items-center rounded-full bg-[#c98a5b] text-[8px] font-bold text-white">SR</span>
            <span className="text-[8.5px] leading-tight text-white/55">
              <b className="block font-semibold text-white/90">Sofía R.</b>Administración
            </span>
          </span>
        </div>

        {/* ── El tablero ── */}
        <div className="min-w-0 flex-1 p-3">
          <div className="flex items-center gap-2.5 text-[9.5px] font-semibold text-white/50">
            <span>Hoy</span>
            <span>Semana</span>
            <span className="text-white">Mes</span>
            <span className="ml-auto flex w-40 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-[0.3rem] text-[9px] font-normal whitespace-nowrap text-white/40">
              <Trazo icono="buscar" className="size-3 flex-none" />
              Buscar producto o cliente
            </span>
            <span className="relative text-white/70">
              <Trazo icono="campana" className="size-3.5" />
              <span className="absolute -top-1 -right-1 grid size-2.5 place-items-center rounded-full bg-[#ff8a70] text-[6px] font-bold text-[#060c18]">2</span>
            </span>
            <span className="grid size-5 place-items-center rounded-full bg-[#c98a5b] text-[8px] font-bold text-white">SR</span>
          </div>

          <div className="mt-2.5 grid grid-cols-[1.5fr_1fr_0.82fr] gap-2">
            {/* La bienvenida: lo de hoy y el objetivo del mes. */}
            <Tarjeta className="p-2.5">
              <div className="flex items-start justify-between gap-2">
                <b className="text-[12.5px] leading-tight text-white">Buen día, Sofía</b>
                <Pastilla color={AMBAR}>12 por despachar</Pastilla>
              </div>
              <p className="mt-0.5 text-[9px] text-white/60">
                Hoy se vendieron <b className="text-white">$ 8.412.300</b> <span className="font-semibold text-[#3dd68c]">↗ 12 %</span>
              </p>
              <p className="mt-2 flex justify-between text-[8.5px] text-white/55">
                <b className="font-semibold text-white">Objetivo del mes</b>
                78 % de $ 240 M
              </p>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-[78%] rounded-full" style={{ background: DEGRADADO }} />
              </span>
              <div className="mt-2 grid grid-cols-3 divide-x divide-white/[0.08] rounded-lg border border-white/[0.08]">
                {[
                  [CELESTE, '312', 'Pedidos hoy'],
                  [HIELO, '$ 187,2 M', 'Ventas del mes'],
                  [VERDE, '1.284', 'Productos'],
                ].map(([color, valor, rotulo]) => (
                  <span key={rotulo} className="px-1.5 py-1.5">
                    <b className="block text-[11px] leading-tight whitespace-nowrap" style={{ color }}>
                      {valor}
                    </b>
                    <span className="block text-[7.5px] whitespace-nowrap text-white/50">{rotulo}</span>
                  </span>
                ))}
              </div>
              <div className="mt-2 flex gap-1.5">
                <Boton className="px-2.5 py-1 text-[9px]">+ Nueva venta</Boton>
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-semibold text-white">Ver pedidos →</span>
              </div>
            </Tarjeta>

            {/* Las ventas del mes, con su curva. */}
            <Tarjeta className="flex flex-col overflow-hidden">
              <div className="p-2.5 pb-0">
                <div className="flex items-center gap-1.5">
                  <Ficha color={CELESTE} icono="caja" className="size-5" />
                  <span className="text-[9.5px] text-white/65">Ventas del mes</span>
                </div>
                <p className="mt-1.5 flex items-baseline gap-1.5">
                  <b className="text-[16px] leading-none text-white">$ 187,2 M</b>
                  <Pastilla color={VERDE}>↗ 12,5 %</Pastilla>
                </p>
                <p className="mt-1 text-[8px] text-white/45">contra el mes anterior</p>
              </div>
              <svg viewBox="0 0 150 70" preserveAspectRatio="none" className="mt-auto h-[4.25rem] w-full" fill="none">
                <defs>
                  <pattern id="trama-gestion-mes" width="4" height="4" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.6" fill={CELESTE} fillOpacity="0.55" />
                  </pattern>
                  <linearGradient id="velo-gestion-mes" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor={CELESTE} stopOpacity="0.28" />
                    <stop offset="1" stopColor={CELESTE} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 50 C18 40 30 36 46 40 S70 48 84 40 S112 22 150 12 V70 H0Z" fill="url(#velo-gestion-mes)" />
                <path d="M0 50 C18 40 30 36 46 40 S70 48 84 40 S112 22 150 12 V70 H0Z" fill="url(#trama-gestion-mes)" />
                <path d="M0 50 C18 40 30 36 46 40 S70 48 84 40 S112 22 150 12" stroke={CELESTE} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
              </svg>
            </Tarjeta>

            {/* La dona: cuánto de lo vendido ya está cobrado. */}
            <Tarjeta className="p-2.5">
              <div className="flex items-center gap-1.5">
                <Ficha color={VERDE} icono="tesoreria" className="size-5" />
                <span className="text-[9.5px] text-white/65">Cobranzas</span>
              </div>
              <p className="mt-1.5 flex items-baseline gap-1">
                <b className="text-[16px] leading-none text-white">84 %</b>
                <span className="text-[8px] text-white/45">cobrado</span>
              </p>
              <span className="relative mx-auto mt-2 block size-[4.5rem]">
                <svg viewBox="0 0 60 60" className="size-full -rotate-90" fill="none">
                  <circle cx="30" cy="30" r="25" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                  {dona.map(({ color, largo, desde }) => (
                    <circle
                      key={color}
                      cx="30"
                      cy="30"
                      r="25"
                      stroke={color}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${Math.max(largo - 5, 0.5)} ${vuelta}`}
                      strokeDashoffset={-(desde + 2.5)}
                    />
                  ))}
                </svg>
                <span className="absolute inset-0 grid place-content-center text-center">
                  <b className="text-[10px] leading-none text-white">$ 157,2 M</b>
                  <span className="mt-0.5 text-[7px] text-white/50">ya en caja</span>
                </span>
              </span>
            </Tarjeta>
          </div>

          <div className="mt-2 grid grid-cols-[1.62fr_1fr] gap-2">
            {/* Ventas y margen de los últimos seis meses. */}
            <Tarjeta className="flex flex-col">
              <div className="p-2.5 pb-0">
                <div className="flex items-start justify-between">
                  <div>
                    <b className="block text-[11.5px] leading-tight text-white">Ventas y margen</b>
                    <span className="text-[8.5px] text-white/50">Cómo viene el semestre</span>
                  </div>
                  <span className="flex rounded-full border border-white/[0.08] bg-white/[0.04] p-0.5 text-[8px] font-semibold text-white/50">
                    <span className="px-1.5 py-0.5">7D</span>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-white">6M</span>
                    <span className="px-1.5 py-0.5">12M</span>
                  </span>
                </div>
                <p className="mt-1.5 flex gap-3 text-[8.5px] text-white/60">
                  <span className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full" style={{ background: CELESTE }} />
                    Ventas
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full" style={{ background: VERDE }} />
                    Margen
                  </span>
                </p>
              </div>
              <svg viewBox="0 0 300 104" className="mt-1 w-full px-1" fill="none">
                <defs>
                  <pattern id="trama-gestion-ventas" width="4" height="4" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.55" fill={CELESTE} fillOpacity="0.5" />
                  </pattern>
                  <pattern id="trama-gestion-margen" width="4" height="4" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.55" fill={VERDE} fillOpacity="0.6" />
                  </pattern>
                </defs>
                {[
                  ['$ 200 M', 10],
                  ['$ 150 M', 31],
                  ['$ 100 M', 52],
                  ['$ 50 M', 73],
                ].map(([rotulo, y]) => (
                  <g key={rotulo}>
                    <text x="0" y={Number(y) + 2.5} fontSize="6.5" fill="rgba(255,255,255,0.4)">
                      {rotulo}
                    </text>
                    <path d={`M30 ${y}H296`} stroke="rgba(255,255,255,0.07)" strokeDasharray="2 3" />
                  </g>
                ))}
                <path d="M30 56 C62 46 88 40 122 44 S176 50 204 38 S262 22 296 15 V90 H30Z" fill="url(#trama-gestion-ventas)" />
                <path d="M30 56 C62 46 88 40 122 44 S176 50 204 38 S262 22 296 15" stroke={CELESTE} strokeWidth="1.7" />
                <path d="M30 78 C70 75 100 72 132 73 S190 70 220 67 S270 63 296 60 V90 H30Z" fill="url(#trama-gestion-margen)" />
                <path d="M30 78 C70 75 100 72 132 73 S190 70 220 67 S270 63 296 60" stroke={VERDE} strokeWidth="1.5" />
                <circle cx="296" cy="15" r="2.6" fill="#060c18" stroke={CELESTE} strokeWidth="1.6" />
                {['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'].map((mes, i) => (
                  <text key={mes} x={30 + i * 53.2} y="101" fontSize="6.5" fill="rgba(255,255,255,0.4)" textAnchor={i === 5 ? 'end' : i === 0 ? 'start' : 'middle'}>
                    {mes}
                  </text>
                ))}
              </svg>
              <p className="mt-auto flex gap-4 border-t border-white/[0.07] px-2.5 py-1.5 text-[8.5px] text-white/50">
                <span>
                  Ticket promedio <b className="text-white">$ 26.960</b>
                </span>
                <span>
                  Margen <b className="text-white">34,8 %</b>
                </span>
                <span className="ml-auto">
                  Caja <b className="text-[#3dd68c]">al día</b>
                </span>
              </p>
            </Tarjeta>

            {/* De qué canal vino cada peso. */}
            <Tarjeta className="flex flex-col p-2.5">
              <b className="block text-[11.5px] leading-tight text-white">Ventas por canal</b>
              <span className="text-[8.5px] text-white/50">Todo sobre el mismo stock</span>
              <p className="mt-1.5 flex items-baseline gap-1.5">
                <b className="text-[15px] leading-none text-white">$ 187,2 M</b>
                <span className="text-[8px] text-white/50">en 6.944 pedidos</span>
              </p>
              <span className="mt-2 block">
                <Tramos partes={canales.map(([color, , , , , peso]) => [color, peso])} />
              </span>
              <ul className="mt-2 flex flex-col gap-1.5">
                {canales.map(([color, icono, nombre, parte, monto]) => (
                  <li key={nombre} className="flex items-center gap-1.5">
                    <Ficha color={color} icono={icono} className="size-5" />
                    <span className="min-w-0 flex-1 leading-tight">
                      <b className="block truncate text-[9.5px] font-semibold text-white">{nombre}</b>
                      <span className="block text-[7.5px] text-white/45">{parte}</span>
                    </span>
                    <b className="text-[9.5px] whitespace-nowrap text-white">{monto}</b>
                  </li>
                ))}
              </ul>
            </Tarjeta>
          </div>
        </div>
      </div>
    </Marco>
  );
}

/* ══ Las pantallas chicas: una por área ══════════════════════════════════ */

/** Stock: cuánto vale, cómo está y dónde está cada cosa. */
export function GestionStock() {
  const filas: [string, string, string, string, string, string][] = [
    ['A-12-03', 'Remera básica blanca · M', 'Central', '240', 'En stock', VERDE],
    ['F-21-02', 'Buzo canguro gris · L', 'Norte', '3', 'Bajo mínimo', AMBAR],
    ['C-08-01', 'Campera denim · M', 'Central', '0', 'Sin stock', CORAL],
  ];
  return (
    <Marco titulo="Gestión · Stock">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Stock valorizado</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 184,6 M</p>
          </div>
          <Pastilla color={CELESTE}>1.284 productos</Pastilla>
        </div>
        <span className="mt-2.5 block">
          <Tramos
            partes={[
              [CELESTE, 80],
              [AMBAR, 13],
              [CORAL, 7],
            ]}
          />
        </span>
        <p className="mt-1.5 flex justify-between text-[8.5px] text-white/50">
          <span>
            En stock <b className="text-white">1.268</b>
          </span>
          <span>
            Bajo mínimo <b className="text-[#f5a524]">12</b>
          </span>
          <span>
            Sin stock <b className="text-[#ff8a70]">4</b>
          </span>
        </p>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {filas.map(([lugar, nombre, deposito, stock, estado, color]) => (
            <li key={lugar}>
              <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
                <span className="rounded-md bg-black/35 px-1.5 py-1 font-mono text-[9px] font-medium text-[#4fb4ee]">{lugar}</span>
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10.5px] font-semibold text-white">{nombre}</b>
                  <span className="block text-[8.5px] text-white/45">Depósito {deposito}</span>
                </span>
                <span className="text-right leading-tight">
                  <b className="block text-[11px]" style={{ color: stock === '240' ? '#fff' : color }}>
                    {stock}
                  </b>
                  <Pastilla color={color}>{estado}</Pastilla>
                </span>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2 flex items-center gap-2 px-2 py-1.5">
          <Ficha color={CELESTE} icono="camion" />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block text-[10px] font-semibold text-white">Transferencia en camino</b>
            <span className="block text-[8.5px] text-white/50">Central → Norte · 48 unidades</span>
          </span>
          <Pastilla color={VERDE}>Hoy</Pastilla>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** Ventas y caja: el punto de venta, con el turno y su arqueo. */
export function GestionVentas() {
  // 2 × 18.900 + 48.900 + 14.500 = 101.200.
  const renglones: [string, string, string][] = [
    ['Remera básica blanca · M', '× 2', '$ 37.800'],
    ['Jean recto azul · 42', '× 1', '$ 48.900'],
    ['Gorra clásica blanca', '× 1', '$ 14.500'],
  ];
  return (
    <Marco titulo="Punto de venta · Caja 2">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Venta #18.342</p>
          <Pastilla color={VERDE}>Turno abierto</Pastilla>
        </div>
        <Tarjeta className="mt-2 px-2.5">
          {renglones.map(([nombre, cantidad, importe], i) => (
            <p key={nombre} className={`flex items-center gap-2 py-1.5 text-[10px] text-white/75 ${i ? 'border-t border-white/[0.07]' : ''}`}>
              <span className="min-w-0 flex-1 truncate text-white">{nombre}</span>
              <span className="text-white/45">{cantidad}</span>
              <b className="w-14 text-right text-white">{importe}</b>
            </p>
          ))}
        </Tarjeta>
        <p className="mt-2.5 flex items-end justify-between">
          <span className="text-[9.5px] text-white/55">Total · 4 unidades</span>
          <b className="text-[20px] leading-none tracking-tight text-white">$ 101.200</b>
        </p>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center text-[8.5px] font-semibold">
          {['Efectivo', 'Tarjeta', 'QR', 'Cta. cte.'].map((medio) => (
            <span
              key={medio}
              className={`rounded-lg py-1.5 ${
                medio === 'Tarjeta' ? 'bg-[#4fb4ee]/15 text-white shadow-[inset_0_0_0_1px_rgba(79,180,238,0.6)]' : 'border border-white/[0.08] bg-white/[0.04] text-white/55'
              }`}
            >
              {medio}
            </span>
          ))}
        </div>
        <Boton className="mt-2.5 py-2 text-[11px]">Cobrar $ 101.200</Boton>
        <p className="mt-2.5 flex items-center gap-1.5 text-[9px] text-white/55">
          <span className="text-[#3dd68c]">
            <Trazo icono="reloj" className="size-3" />
          </span>
          Arqueo del turno mañana: <b className="text-white">sin diferencias</b>
        </p>
      </div>
    </Marco>
  );
}

/** Clientes y cuentas corrientes: cuánto debe cada uno y por qué. */
export function GestionCuentas() {
  return (
    <Marco titulo="Clientes · Cuenta corriente">
      <div className="p-3">
        <div className="flex items-center gap-2">
          <span className="grid size-7 flex-none place-items-center rounded-full text-[9.5px] font-bold text-white" style={{ background: DEGRADADO }}>
            CA
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block text-[11.5px] text-white">Casa Alba Deco</b>
            <span className="block text-[8.5px] text-white/50">Mayorista · Lista 2</span>
          </span>
          <Pastilla color={VERDE}>Al día</Pastilla>
        </div>
        <Tarjeta className="mt-2.5 p-2.5">
          <p className="text-[9.5px] text-white/55">Saldo de la cuenta</p>
          <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 674.600</p>
          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-[22%] rounded-full" style={{ background: DEGRADADO }} />
          </span>
          <p className="mt-1 flex justify-between text-[8.5px] text-white/50">
            <span>Crédito usado</span>
            <span>
              de <b className="text-white">$ 3.000.000</b>
            </span>
          </p>
        </Tarjeta>
        <ul className="mt-2 flex flex-col gap-1.5">
          <li className="flex items-center gap-2">
            <Ficha color={CELESTE} icono="factura" />
            <span className="min-w-0 flex-1 leading-tight">
              <b className="block text-[10px] font-semibold text-white">Factura A 0003-00001842</b>
              <span className="block text-[8.5px] text-white/45">Pedido #4821 · 2 dic</span>
            </span>
            <b className="text-[10px] whitespace-nowrap text-white">$ 1.574.600</b>
          </li>
          <li className="flex items-center gap-2">
            <Ficha color={VERDE} icono="tesoreria" />
            <span className="min-w-0 flex-1 leading-tight">
              <b className="block text-[10px] font-semibold text-white">Cobranza · Transferencia</b>
              <span className="block text-[8.5px] text-white/45">Imputada al pedido #4821 · 3 dic</span>
            </span>
            <b className="text-[10px] whitespace-nowrap text-[#3dd68c]">− $ 900.000</b>
          </li>
        </ul>
        <Boton className="mt-2.5 py-2 text-[11px]">Registrar cobranza</Boton>
      </div>
    </Marco>
  );
}

/** Tesorería: dónde está la plata, cuenta por cuenta. */
export function GestionTesoreria() {
  // 24.150.000 + 12.500.000 + 3.480.000 + 2.250.000 = 42.380.000.
  const cuentas: [string, ClaveDeTrazo, string, string, string, number][] = [
    [AZUL, 'tesoreria', 'Banco · Cuenta corriente', 'Conciliado hoy', '$ 24.150.000', 24.15],
    [CELESTE, 'ventas', 'MercadoPago', 'Se acredita mañana', '$ 12.500.000', 12.5],
    [VERDE, 'caja', 'Caja Centro', 'Turno abierto', '$ 3.480.000', 3.48],
    [AMBAR, 'caja', 'Caja Norte', 'Turno abierto', '$ 2.250.000', 2.25],
  ];
  return (
    <Marco titulo="Tesorería · Hoy">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Disponible</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 42.380.000</p>
          </div>
          <Pastilla color={CELESTE}>4 cuentas</Pastilla>
        </div>
        <span className="mt-2.5 block">
          <Tramos partes={cuentas.map(([color, , , , , peso]) => [color, peso])} />
        </span>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {cuentas.map(([color, icono, nombre, nota, monto]) => (
            <li key={nombre} className="flex items-center gap-2">
              <Ficha color={color} icono={icono} />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[10px] font-semibold text-white">{nombre}</b>
                <span className="block text-[8.5px] text-white/45">{nota}</span>
              </span>
              <b className="text-[10px] whitespace-nowrap text-white">{monto}</b>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2.5 flex items-center gap-2 px-2 py-1.5">
          <Ficha color={HIELO} icono="factura" />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block text-[10px] font-semibold text-white">3 cheques a depositar</b>
            <span className="block text-[8.5px] text-white/50">Vencen esta semana</span>
          </span>
          <b className="text-[10px] whitespace-nowrap text-white">$ 4.200.000</b>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** Facturación: la factura del pedido, aprobada por ARCA. */
export function GestionFactura() {
  // 1.301.322 + 273.278 = 1.574.600 (IVA del 21 %).
  return (
    <Marco titulo="Facturación · ARCA">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div className="leading-tight">
            <p className="text-[12.5px] font-semibold text-white">Factura A</p>
            <p className="font-mono text-[9.5px] text-white/50">0003-00001842</p>
          </div>
          <Pastilla color={VERDE}>✓ Aprobada por ARCA</Pastilla>
        </div>
        <Tarjeta className="mt-2.5 px-2.5 py-1">
          {[
            ['Cliente', 'Casa Alba Deco'],
            ['Pedido', '#4821 · 12 unidades'],
            ['Neto gravado', '$ 1.301.322'],
            ['IVA 21 %', '$ 273.278'],
          ].map(([rotulo, valor], i) => (
            <p key={rotulo} className={`flex justify-between py-1.5 text-[10px] ${i ? 'border-t border-white/[0.07]' : ''}`}>
              <span className="text-white/55">{rotulo}</span>
              <span className="text-white">{valor}</span>
            </p>
          ))}
        </Tarjeta>
        <p className="mt-2.5 flex items-end justify-between">
          <span className="text-[9.5px] text-white/55">Total</span>
          <b className="text-[20px] leading-none tracking-tight text-white">$ 1.574.600</b>
        </p>
        <Tarjeta className="mt-2.5 flex items-center gap-2 px-2 py-1.5">
          <Ficha color={VERDE} icono="candado" />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block font-mono text-[9.5px] font-semibold text-white">CAE 74492318650417</b>
            <span className="block text-[8.5px] text-white/50">Vence el 12 de diciembre</span>
          </span>
        </Tarjeta>
        <p className="mt-2.5 flex items-center gap-1.5 text-[9px] text-white/55">
          <span className="size-1.5 rounded-full bg-[#3dd68c]" />
          Salió sola al aprobar el pedido, en <b className="text-white">1,1 s</b>
        </p>
      </div>
    </Marco>
  );
}

/** Permisos y registro: quién hizo qué, y a qué hora. */
export function GestionRegistro() {
  const movimientos: [string, string, string, string, string][] = [
    ['#c98a5b', 'SR', 'Sofía R.', 'Aprobó el pedido #4821', '14:32'],
    [AZUL, 'MG', 'Martín G.', 'Transfirió 48 u. a Norte', '14:10'],
    ['#0b7a52', 'LP', 'Lucía P.', 'Cerró la Caja 2 sin diferencias', '13:58'],
    ['#b7791f', 'DA', 'Diego A.', 'Ajustó el stock de RB-0012-M', '12:41'],
  ];
  return (
    <Marco titulo="Gestión · Registro de movimientos">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Hoy</p>
          <Pastilla color={CELESTE}>86 movimientos</Pastilla>
        </div>
        <div className="mt-2 flex gap-1 text-[8.5px] font-semibold">
          {['Todos', 'Ventas', 'Depósito', 'Caja'].map((rol, i) => (
            <span key={rol} className={`rounded-full px-2 py-1 ${i === 0 ? 'bg-white/10 text-white' : 'text-white/50'}`}>
              {rol}
            </span>
          ))}
        </div>
        <ul className="relative mt-2 flex flex-col gap-1.5">
          <span className="absolute top-4 bottom-4 left-[1.1875rem] w-px bg-white/10" aria-hidden />
          {movimientos.map(([color, sigla, nombre, hecho, hora]) => (
            <li key={sigla}>
              <Tarjeta className="relative flex items-center gap-2 px-2 py-1.5">
                <span className="grid size-[1.375rem] flex-none place-items-center rounded-full text-[8px] font-bold text-white" style={{ background: color }}>
                  {sigla}
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10px] font-semibold text-white">{hecho}</b>
                  <span className="block text-[8.5px] text-white/45">{nombre}</span>
                </span>
                <span className="font-mono text-[9px] text-white/50">{hora}</span>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 flex items-center gap-1.5 text-[9px] text-white/55">
          <span className="text-[#4fb4ee]">
            <Trazo icono="candado" className="size-3" />
          </span>
          Cada usuario ve y hace <b className="text-white">solo lo de su rol</b>
        </p>
      </div>
    </Marco>
  );
}

/** Canales: todos venden sobre el mismo stock. */
export function GestionCanales() {
  // 52 + 41 + 33 + 14 + 8 = 148. La venta de abajo es la #18.342 del punto de
  // venta (2 remeras) y parte del stock de 240 que muestra la pantalla de stock.
  const canales: [string, ClaveDeTrazo, string, number][] = [
    [AMBAR, 'ventas', 'Mercado Libre', 52],
    [CELESTE, 'tienda', 'Tienda online', 41],
    [VERDE, 'caja', 'Local Centro', 33],
    [AZUL, 'camion', 'Mayoristas', 14],
    [HIELO, 'clientes', 'WhatsApp', 8],
  ];
  return (
    <Marco titulo="Ventas · Canales">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Pedidos de hoy</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">148</p>
          </div>
          <Pastilla color={VERDE}>Un solo stock</Pastilla>
        </div>
        <ul className="mt-2.5 flex flex-col gap-[7px]">
          {canales.map(([color, icono, nombre, pedidos]) => (
            <li key={nombre} className="flex items-center gap-2">
              <Ficha color={color} icono={icono} className="size-5" />
              <span className="w-[5.1rem] flex-none truncate text-[10px] font-semibold text-white">{nombre}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                <span className="block h-full rounded-full" style={{ width: `${(pedidos / 52) * 100}%`, background: color }} />
              </span>
              <b className="w-5 text-right text-[10px] text-white">{pedidos}</b>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2.5 p-2">
          <p className="flex items-center justify-between gap-2">
            <b className="truncate text-[10px] font-semibold text-white">Remera básica blanca · M</b>
            <span className="font-mono text-[9px] whitespace-nowrap text-white/50">hace 2 s</span>
          </p>
          <p className="mt-1 text-[8.5px] leading-snug text-white/55">Se vendieron 2 en el Local Centro. El stock ya cambió en todos los canales.</p>
          <p className="mt-1.5 flex items-center gap-1.5">
            <span className="text-[9.5px] text-white/40 line-through">240</span>
            <b className="text-[13px] leading-none text-white">238</b>
            <span className="ml-auto flex gap-1">
              <Pastilla color={VERDE}>✓ Mercado Libre</Pastilla>
              <Pastilla color={VERDE}>✓ Tienda</Pastilla>
            </span>
          </p>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** Compras: la factura del proveedor, leída por la IA y cruzada con la orden. */
export function GestionCompras() {
  const leido: [string, string][] = [
    ['Proveedor', 'Textil Sur SA'],
    ['Factura A', '0008-00004417'],
    ['Total con IVA', '$ 2.904.000'],
  ];
  return (
    <Marco titulo="Compras · Factura de proveedor">
      <div className="p-3">
        <div className="flex items-center gap-2">
          <Ficha color={CELESTE} icono="factura" className="size-7" />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block truncate text-[10.5px] font-semibold text-white">factura-textil-sur.pdf</b>
            <span className="block text-[8.5px] text-white/50">Foto subida desde el celular</span>
          </span>
          <Pastilla color={CELESTE}>✦ Leída por IA</Pastilla>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {leido.map(([rotulo, valor]) => (
            <li key={rotulo} className="flex items-center gap-2 rounded-lg border border-dashed border-[#4fb4ee]/35 bg-[#4fb4ee]/[0.06] px-2 py-1.5">
              <span className="w-[4.6rem] flex-none text-[8.5px] text-white/50">{rotulo}</span>
              <b className="min-w-0 flex-1 truncate text-[10px] font-semibold text-white">{valor}</b>
              <span className="text-[#3dd68c]">
                <Trazo icono="tilde" className="size-3" />
              </span>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2.5 p-2.5">
          <p className="flex items-center justify-between">
            <b className="text-[10px] font-semibold text-white">Orden de compra #0312</b>
            <Pastilla color={VERDE}>Coincide</Pastilla>
          </p>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-full rounded-full bg-[#3dd68c]" />
          </span>
          <p className="mt-1 flex justify-between text-[8.5px] text-white/50">
            <span>Recibido con lector</span>
            <span>
              <b className="text-white">120</b> de 120 unidades
            </span>
          </p>
        </Tarjeta>
        <Boton className="mt-2.5 py-2 text-[11px]">Cargar a la cuenta del proveedor</Boton>
      </div>
    </Marco>
  );
}

/** El asistente: una pregunta contestada con los datos de la empresa, y los avisos. */
export function GestionAsistente() {
  // La respuesta repite la cuenta de Casa Alba Deco; el aviso de stock, el buzo
  // que la pantalla de stock muestra bajo mínimo.
  const avisos: [string, ClaveDeTrazo, string, string][] = [
    [AMBAR, 'stock', 'Buzo canguro gris · L: quedan 3', 'Conviene pedir 60 unidades'],
    [CORAL, 'caja', 'Caja Norte: ayer faltaron $ 4.200', 'Turno tarde · Ver el arqueo'],
  ];
  return (
    <Marco titulo="Valtus360 · Asistente">
      <div className="p-3">
        <div className="flex items-center gap-2">
          <span className="grid size-7 flex-none place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
            <Trazo icono="chispa" />
          </span>
          <span className="leading-tight">
            <b className="block text-[11.5px] text-white">Asistente</b>
            <span className="block text-[8.5px] text-white/50">Conoce tu empresa al día</span>
          </span>
        </div>
        <p
          className="mt-2.5 ml-auto w-fit max-w-[82%] rounded-[12px] rounded-br-[4px] px-2.5 py-1.5 text-[10px] font-medium text-white"
          style={{ background: DEGRADADO }}
        >
          ¿Cuánto me debe Casa Alba?
        </p>
        <Tarjeta className="mt-1.5 max-w-[90%] rounded-bl-[4px] px-2.5 py-2">
          <p className="text-[10px] leading-snug text-white/75">
            Casa Alba Deco debe <b className="whitespace-nowrap text-white">$ 674.600</b>. Pagó <span className="whitespace-nowrap">$ 900.000</span> el 3 de
            diciembre y está al día.
          </p>
        </Tarjeta>
        <p className="mt-3 text-[8.5px] font-semibold tracking-[0.08em] text-white/45 uppercase">Avisos de hoy</p>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {avisos.map(([color, icono, titulo, detalle]) => (
            <li key={titulo}>
              <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
                <Ficha color={color} icono={icono} />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10px] font-semibold text-white">{titulo}</b>
                  <span className="block text-[8.5px] text-white/45">{detalle}</span>
                </span>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 flex items-center rounded-full border border-white/10 bg-black/25 py-1 pr-1 pl-3 text-[9.5px] text-white/40">
          Preguntá lo que necesites
          <span className="ml-auto grid size-5 place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
            <Trazo icono="enviar" className="size-3" />
          </span>
        </p>
      </div>
    </Marco>
  );
}
