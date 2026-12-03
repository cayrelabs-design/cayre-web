import type { CSSProperties, ReactNode } from 'react';

/**
 * El muro de soluciones: la imagen de la portada.
 *
 * Varias pantallas a la vez (una tienda, un chat con un agente de IA, un
 * tablero, un depósito, una campaña…) subiendo y bajando en tres columnas
 * inclinadas. Ninguna manda sobre las otras: lo que se tiene que entender de
 * un vistazo es que Valtus hace todo eso, no un solo tipo de sistema.
 *
 * Son pantallas dibujadas en código, de muestra. No llevan imágenes ni
 * JavaScript: el movimiento es CSS, y se apaga si el visitante pidió menos
 * movimiento. Para un lector de pantalla el muro no existe (aria-hidden): lo
 * que dice ya está dicho en la lista de servicios.
 */

function Pantalla({
  rotulo,
  clara,
  children,
}: {
  rotulo: string;
  clara?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={clara ? 'pantalla pantalla-clara' : 'pantalla'}>
      <p className="pantalla-rotulo">{rotulo}</p>
      {children}
    </div>
  );
}

/** Una tienda online: dos productos y el botón de comprar. */
function Tienda() {
  return (
    <Pantalla rotulo="E-commerce" clara>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="aspect-[4/5] rounded-lg bg-[#d9e6f2]" />
        <div className="aspect-[4/5] rounded-lg bg-[#f1ddc9]" />
      </div>
      <p className="mt-3 text-[13px] font-semibold text-[#0b1020]">Sillón Oslo · 3 cuerpos</p>
      <p className="text-[12px] text-[#5b6478]">En stock · Envío a todo el país</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[17px] font-bold tracking-tight text-[#0b1020]">$ 489.900</span>
        <span className="rounded-full bg-[#0b1020] px-3.5 py-1.5 text-[11.5px] font-semibold text-white">Comprar</span>
      </div>
    </Pantalla>
  );
}

/** Un chat: el cliente pregunta y el agente de IA responde con el stock real. */
function Chat() {
  return (
    <Pantalla rotulo="CRM + IA">
      <div className="mt-3 flex flex-col gap-2 text-[12.5px] leading-snug">
        <p className="max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-white/90">
          Hola, ¿tienen el modelo en gris?
        </p>
        <p className="max-w-[88%] self-end rounded-2xl rounded-br-sm bg-[#1089c6] px-3 py-2 text-white">
          Sí, quedan 14. ¿Te armo el pedido con envío para mañana?
        </p>
        <p className="max-w-[60%] self-start rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-white/90">Dale 🙌</p>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[11px] font-medium text-[#4fb4ee]">
        <span className="size-1.5 rounded-full bg-[#3dd68c]" />
        Agente de IA · atendiendo
      </p>
    </Pantalla>
  );
}

/** Un tablero: la venta del día y sus barras. */
function Tablero() {
  const barras = [38, 52, 44, 70, 61, 86, 74];
  return (
    <Pantalla rotulo="Dashboard">
      <p className="mt-3 text-[11.5px] text-white/55">Ventas de hoy</p>
      <p className="text-[26px] leading-tight font-bold tracking-tight text-white">$ 8.412.300</p>
      <div className="mt-3 flex h-20 items-end gap-1.5">
        {barras.map((alto, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-[3px]"
            style={{ height: `${alto}%`, background: i === 5 ? '#4fb4ee' : 'rgba(255,255,255,0.14)' }}
          />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-[10.5px] text-white/55">
        <span>
          <b className="block text-[13px] text-white">312</b>pedidos
        </span>
        <span>
          <b className="block text-[13px] text-white">5</b>sucursales
        </span>
        <span>
          <b className="block text-[13px] text-[#3dd68c]">Al día</b>caja
        </span>
      </div>
    </Pantalla>
  );
}

/** El depósito: un pedido que se va armando con el escáner. */
function Deposito() {
  const renglones: [string, boolean][] = [
    ['Estante A-12 · 4 unidades', true],
    ['Estante C-03 · 2 unidades', true],
    ['Estante F-21 · 1 unidad', false],
  ];
  return (
    <Pantalla rotulo="Depósito">
      <p className="mt-3 text-[13px] font-semibold text-white">Pedido 4821 · en preparación</p>
      <ul className="mt-2.5 flex flex-col gap-1.5 text-[12px]">
        {renglones.map(([texto, listo]) => (
          <li key={texto} className="flex items-center gap-2.5 rounded-lg bg-white/[0.06] px-2.5 py-2 text-white/80">
            <span
              className="grid size-4 flex-none place-items-center rounded-full text-[9px] font-bold"
              style={listo ? { background: '#3dd68c', color: '#05080f' } : { border: '1.5px solid rgba(255,255,255,0.35)' }}
            >
              {listo ? '✓' : ''}
            </span>
            {texto}
          </li>
        ))}
      </ul>
      {/* Un código de barras de adorno. */}
      <div className="mt-3 flex h-7 items-stretch gap-[3px] opacity-70">
        {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2].map((ancho, i) => (
          <span key={i} className="bg-white" style={{ width: ancho }} />
        ))}
      </div>
    </Pantalla>
  );
}

/** Una campaña: la curva de ventas que trajo la pauta. */
function Campana() {
  return (
    <Pantalla rotulo="Marketing digital">
      <p className="mt-3 text-[13px] font-semibold text-white">Campaña de invierno</p>
      <p className="text-[11.5px] text-white/55">Ventas que trajo la pauta</p>
      <svg viewBox="0 0 240 80" className="mt-2 w-full" fill="none">
        <path d="M0 66 C30 62 44 50 70 48 S112 30 140 34 S190 12 240 6 V80 H0Z" fill="url(#relleno-campana)" />
        <path d="M0 66 C30 62 44 50 70 48 S112 30 140 34 S190 12 240 6" stroke="#4fb4ee" strokeWidth="2.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="relleno-campana" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#4fb4ee" stopOpacity="0.35" />
            <stop offset="1" stopColor="#4fb4ee" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="mt-2 flex gap-1.5 text-[10.5px] font-medium">
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/80">Instagram</span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/80">Google</span>
        <span className="rounded-full bg-[#3dd68c]/15 px-2.5 py-1 text-[#3dd68c]">Rinde</span>
      </div>
    </Pantalla>
  );
}

/** Una automatización: los pasos que se encadenan solos. */
function Automatizacion() {
  const pasos = ['Entra el pedido', 'Se reserva el stock', 'Sale la factura', 'Se avisa al cliente'];
  return (
    <Pantalla rotulo="Automatización" clara>
      <ol className="mt-3 flex flex-col gap-1.5 text-[12.5px] font-medium text-[#0b1020]">
        {pasos.map((paso, i) => (
          <li key={paso} className="flex items-center gap-2.5 rounded-lg bg-white px-3 py-2 shadow-[0_1px_0_rgba(11,16,32,0.08)]">
            <span className="grid size-5 flex-none place-items-center rounded-full bg-[#1089c6] text-[10px] font-bold text-white">
              {i + 1}
            </span>
            {paso}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[11.5px] text-[#5b6478]">Sin que nadie toque nada.</p>
    </Pantalla>
  );
}

/** El seguimiento: un recorrido con sus paradas. */
function Seguimiento() {
  return (
    <Pantalla rotulo="Seguimiento en vivo">
      <svg viewBox="0 0 240 110" className="mt-3 w-full rounded-lg bg-white/[0.05]" fill="none">
        <path d="M0 28 H240 M0 62 H240 M0 92 H240 M48 0 V110 M118 0 V110 M190 0 V110" stroke="rgba(255,255,255,0.07)" />
        <path d="M22 92 H118 V62 H190 V20" stroke="#4fb4ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="92" r="4" fill="#fff" />
        <circle cx="190" cy="20" r="4" fill="#3dd68c" />
        <circle cx="150" cy="62" r="6" fill="#4fb4ee" stroke="#0e1628" strokeWidth="2.5" />
      </svg>
      <p className="mt-3 text-[13px] font-semibold text-white">Llega en 12 minutos</p>
      <p className="text-[11.5px] text-white/55">El cliente lo ve desde su teléfono</p>
    </Pantalla>
  );
}

/** La caja: el cierre del día. */
function Caja() {
  return (
    <Pantalla rotulo="Caja y facturación">
      <div className="mt-3 flex items-center gap-3">
        <span className="grid size-9 flex-none place-items-center rounded-full bg-[#3dd68c] text-[15px] font-bold text-[#05080f]">✓</span>
        <div>
          <p className="text-[13.5px] font-semibold text-white">Caja cerrada sin diferencias</p>
          <p className="text-[11.5px] text-white/55">Todas las sucursales</p>
        </div>
      </div>
      <ul className="mt-3 flex flex-col gap-1 text-[11.5px] text-white/70">
        <li className="flex justify-between border-t border-white/10 pt-1.5">
          <span>Factura A 0019-00004127</span>
          <span className="text-[#3dd68c]">Emitida</span>
        </li>
        <li className="flex justify-between border-t border-white/10 pt-1.5">
          <span>Factura B 0019-00012880</span>
          <span className="text-[#3dd68c]">Emitida</span>
        </li>
      </ul>
    </Pantalla>
  );
}

/** Un portal mayorista: el cliente arma su pedido solo. */
function Mayorista() {
  return (
    <Pantalla rotulo="Portal mayorista">
      <ul className="mt-3 flex flex-col gap-1.5 text-[12px] text-white/80">
        {[
          ['Remera básica · curva completa', '× 60'],
          ['Jean recto azul', '× 24'],
          ['Buzo canguro', '× 36'],
        ].map(([producto, cantidad]) => (
          <li key={producto} className="flex justify-between rounded-lg bg-white/[0.06] px-2.5 py-2">
            <span>{producto}</span>
            <b className="text-white">{cantidad}</b>
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-full bg-white px-3 py-2 text-center text-[12px] font-semibold text-[#0b1020]">
        Confirmar pedido
      </p>
    </Pantalla>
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
const PANTALLAS = {
  tienda: Tienda,
  chat: Chat,
  tablero: Tablero,
  deposito: Deposito,
  campana: Campana,
  automatizacion: Automatizacion,
  seguimiento: Seguimiento,
  caja: Caja,
  mayorista: Mayorista,
};

export type ClaveDePantalla = keyof typeof PANTALLAS;

/** Un racimo de pantallas en perspectiva, como un recorte del muro. De adorno. */
export function RacimoDePantallas({ claves, className = '' }: { claves: ClaveDePantalla[]; className?: string }) {
  return (
    <div className={`racimo ${className}`} aria-hidden>
      {claves.map((clave, i) => {
        const Pieza = PANTALLAS[clave];
        return (
          <div key={clave} className="racimo-pieza" style={{ '--n': i } as CSSProperties}>
            <Pieza />
          </div>
        );
      })}
    </div>
  );
}
