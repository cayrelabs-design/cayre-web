import {
  AMBAR,
  AZUL,
  CELESTE,
  type ClaveDeTrazo,
  CORAL,
  DEGRADADO,
  Ficha,
  Marco,
  Pastilla,
  Tarjeta,
  Trazo,
  VERDE,
} from './PantallasGestion';

/**
 * Las pantallas de muestra de Dashboards.
 *
 * Usan las mismas piezas que las de los otros servicios (marco, tarjetas,
 * fichas, pastillas). A propósito no hay dos armadas igual: un semáforo, un
 * esquema de fuentes que confluyen, un aviso que llega al teléfono, una
 * pregunta contestada con un gráfico, un mapa de burbujas, una proyección, un
 * mapa con el reparto y la imagen de una cámara.
 *
 * Los datos son de ejemplo y continúan los de la pantalla grande de la
 * cabecera: hoy a las 14:32 van $ 8.412.300 en 312 pedidos, con 27 entregas en
 * curso; Centro, la tienda online y Norte venden 3,1, 2,9 y 2,4 millones; lo
 * más vendido es la remera básica blanca (86) y el jean recto azul (41).
 * Ningún dato es de un cliente.
 */

/** El punto verde que late: el dato es de ahora. */
function EnVivo({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-[#3dd68c]/15 px-2 py-1 text-[8.5px] leading-none font-semibold whitespace-nowrap text-[#3dd68c]">
      <span className="respirar size-1.5 rounded-full bg-[#3dd68c]" />
      {children}
    </span>
  );
}

/** Hoy: la empresa en una pantalla, con un semáforo por área. */
export function DashHoy() {
  const areas: [ClaveDeTrazo, string, string, string, string][] = [
    ['caja', 'Caja', 'Al día', 'Las 3 cajas cerraron bien', VERDE],
    ['stock', 'Stock', '4 por agotarse', 'El jean recto, hoy', AMBAR],
    ['clientes', 'Cobranzas', '$ 1,2 M vencidos', '3 clientes mayoristas', CORAL],
    ['camion', 'Entregas', '27 en curso', '23 van en hora', CELESTE],
  ];
  return (
    <Marco titulo="Dashboard · Hoy">
      <div className="p-3">
        <div className="flex gap-1 text-[8.5px] font-semibold">
          {['Dueño', 'Sucursal', 'Depósito'].map((rol, i) => (
            <span key={rol} className={`rounded-full px-2 py-1 ${i === 0 ? 'bg-white/10 text-white' : 'text-white/50'}`}>
              {rol}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Ventas de hoy</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 8.412.300</p>
          </div>
          <EnVivo>En vivo · 14:32</EnVivo>
        </div>
        <p className="mt-1 text-[9px] text-white/55">
          <b className="text-[#3dd68c]">▲ 12 %</b> contra ayer a esta hora · 312 pedidos
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {areas.map(([icono, area, dato, detalle, color]) => (
            <Tarjeta key={area} className="p-2">
              <p className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-[8.5px] text-white/55">
                  <Trazo icono={icono} className="size-3" />
                  {area}
                </span>
                <i className="size-2 rounded-full" style={{ background: color, boxShadow: `0 0 0 3px ${color}30` }} />
              </p>
              <b className="mt-1 block text-[11px] leading-tight whitespace-nowrap text-white">{dato}</b>
              <span className="block truncate text-[8.5px] text-white/45">{detalle}</span>
            </Tarjeta>
          ))}
        </div>
      </div>
    </Marco>
  );
}

/** Las fuentes: todo confluye en un solo número, sin que nadie cargue nada. */
export function DashFuentes() {
  const fuentes: [ClaveDeTrazo, string, string][] = [
    ['tablero', 'Sistema de gestión', 'Ventas, stock y caja'],
    ['ventas', 'Tienda online', 'Pedidos y visitas'],
    ['tesoreria', 'Bancos y MercadoPago', 'Cobros y saldos'],
    ['megafono', 'Meta y Google', 'Lo invertido'],
    ['factura', 'Tus planillas', 'Las que ya usás'],
  ];
  // Cada fila mide 30 de alto con 6 de separación: los centros caen en 15, 51, 87, 123 y 159.
  const centros = [15, 51, 87, 123, 159];
  return (
    <Marco titulo="Dashboard · De dónde salen los datos">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Un solo número</p>
          <Pastilla color={VERDE}>5 fuentes al día</Pastilla>
        </div>
        <div className="mt-2.5 flex items-center">
          <ul className="flex w-[8.25rem] flex-none flex-col gap-[6px]">
            {fuentes.map(([icono, nombre, detalle]) => (
              <li key={nombre} className="flex h-[30px] items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-1.5">
                <span className="flex-none text-[#4fb4ee]">
                  <Trazo icono={icono} className="size-3" />
                </span>
                <span className="min-w-0 leading-tight">
                  <b className="block truncate text-[8.5px] font-semibold text-white">{nombre}</b>
                  <span className="block truncate text-[7.5px] text-white/45">{detalle}</span>
                </span>
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 34 174" className="h-[174px] w-[34px] flex-none" fill="none" aria-hidden>
            {centros.map((y) => (
              <path key={y} d={`M0 ${y} C18 ${y} 16 87 34 87`} stroke="#4fb4ee" strokeOpacity="0.55" strokeWidth="1.2" />
            ))}
          </svg>
          <div className="min-w-0 flex-1 rounded-[10px] p-2 text-center" style={{ background: `${AZUL}26`, boxShadow: `inset 0 0 0 1px ${CELESTE}66` }}>
            <span className="mx-auto grid size-6 place-items-center rounded-md text-white" style={{ background: DEGRADADO }}>
              <Trazo icono="tablero" className="size-3.5" />
            </span>
            <p className="mt-1.5 text-[8px] text-white/55">Ventas de hoy</p>
            <b className="block text-[11.5px] leading-tight tracking-tight text-white">$ 8.412.300</b>
            <p className="mt-1 text-[7.5px] leading-snug text-white/50">El mismo en la caja, en el banco y en tu tablero</p>
          </div>
        </div>
        <p className="mt-2.5 flex items-start gap-1.5 text-[9px] leading-snug text-white/55">
          <span className="mt-px flex-none text-[#4fb4ee]">
            <Trazo icono="chispa" className="size-3" />
          </span>
          <span>
            Nadie carga nada <b className="text-white">a mano</b>
          </span>
        </p>
      </div>
    </Marco>
  );
}

/** Los avisos: el resumen de la mañana y la alerta, en el WhatsApp del dueño. */
export function DashAviso() {
  return (
    <Marco titulo="WhatsApp · Avisos de tu tablero">
      <div className="p-3">
        <p className="text-center text-[8px] text-white/35">Hoy</p>
        <div className="mt-1.5 max-w-[88%] rounded-[12px] rounded-bl-[4px] border border-white/[0.08] bg-white/[0.07] px-2.5 py-2">
          <p className="text-[9px] font-semibold text-[#4fb4ee]">Resumen de ayer</p>
          {[
            ['Vendiste', '$ 11,2 M', VERDE],
            ['Caja', 'Al día', VERDE],
            ['Por agotarse', '4 productos', AMBAR],
          ].map(([rotulo, valor, color]) => (
            <p key={rotulo} className="mt-1 flex justify-between text-[9.5px]">
              <span className="text-white/60">{rotulo}</span>
              <b style={{ color }}>{valor}</b>
            </p>
          ))}
          <p className="mt-1 text-right font-mono text-[7.5px] text-white/35">08:00</p>
        </div>
        <div
          className="mt-2 max-w-[88%] rounded-[12px] rounded-bl-[4px] px-2.5 py-2"
          style={{ background: `${CORAL}1c`, boxShadow: `inset 0 0 0 1px ${CORAL}66` }}
        >
          <p className="flex items-center gap-1 text-[9px] font-semibold" style={{ color: CORAL }}>
            <Trazo icono="campana" className="size-3" />
            Aviso de stock
          </p>
          <p className="mt-1 text-[10px] leading-snug text-white/85">
            El <b className="text-white">jean recto azul</b> se agota hoy en Centro: quedan 6 y ya se vendieron 41.
          </p>
          <p className="mt-1.5 flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-2 py-1 text-[8.5px] font-semibold text-white">Ver en el tablero</span>
            <span className="font-mono text-[7.5px] text-white/35">14:32</span>
          </p>
        </div>
        <p
          className="mt-2 ml-auto w-fit rounded-[12px] rounded-br-[4px] px-2.5 py-1.5 text-[10px] font-medium text-white"
          style={{ background: DEGRADADO }}
        >
          ¿Hay en Norte?
        </p>
        <p className="mt-1.5 w-fit max-w-[88%] rounded-[12px] rounded-bl-[4px] border border-white/[0.08] bg-white/[0.07] px-2.5 py-1.5 text-[10px] leading-snug text-white/85">
          Sí: <b className="text-white">22</b> en Norte y <b className="text-white">60</b> en el depósito.
        </p>
      </div>
    </Marco>
  );
}

/** La pregunta: se contesta con el número y con el gráfico. */
export function DashPregunta() {
  const semana: [string, string, string, number, string][] = [
    ['Centro', '$ 21,4 M', '▲ 9 %', 100, VERDE],
    ['Tienda online', '$ 19,8 M', '▲ 3 %', 93, VERDE],
    ['Norte', '$ 15,1 M', '▼ 4 %', 71, CORAL],
  ];
  return (
    <Marco titulo="Dashboard · Preguntale">
      <div className="p-3">
        <p
          className="ml-auto w-fit max-w-[86%] rounded-[12px] rounded-br-[4px] px-2.5 py-1.5 text-[10px] font-medium text-white"
          style={{ background: DEGRADADO }}
        >
          ¿Qué sucursal rindió mejor esta semana?
        </p>
        <Tarjeta className="mt-1.5 rounded-bl-[4px] p-2.5">
          <p className="text-[10px] leading-snug text-white/75">
            <b className="text-white">Centro</b>, con $ 21,4 M: 9 % más que la semana pasada. Norte bajó 4 %.
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {semana.map(([nombre, monto, cambio, ancho, color]) => (
              <li key={nombre}>
                <p className="flex items-center justify-between text-[9px]">
                  <span className="text-white/60">{nombre}</span>
                  <span>
                    <b className="text-white">{monto}</b> <b style={{ color }}>{cambio}</b>
                  </span>
                </p>
                <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <span className="block h-full rounded-full" style={{ width: `${ancho}%`, background: color === CORAL ? CORAL : DEGRADADO }} />
                </span>
              </li>
            ))}
          </ul>
        </Tarjeta>
        <div className="mt-2 flex flex-wrap gap-1">
          {['¿Por qué bajó Norte?', '¿Y el margen?'].map((otra) => (
            <span key={otra} className="rounded-full border border-[#4fb4ee]/40 px-2 py-1 text-[8.5px] font-semibold text-[#a9defa]">
              {otra}
            </span>
          ))}
        </div>
        <p className="mt-2 flex items-center rounded-full border border-white/10 bg-black/25 py-1 pr-1 pl-3 text-[9.5px] text-white/40">
          Preguntá lo que necesites
          <span className="ml-auto grid size-5 place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
            <Trazo icono="enviar" className="size-3" />
          </span>
        </p>
      </div>
    </Marco>
  );
}

/** La rentabilidad: lo que más se vende no siempre es lo que más deja. */
export function DashRentabilidad() {
  // Cada burbuja: dónde cae (más a la derecha, vende más; más arriba, deja más).
  const productos: [string, number, number, number, string][] = [
    ['Remera blanca', 204, 70, 15, AMBAR],
    ['Jean recto', 118, 34, 12, VERDE],
    ['Campera', 52, 22, 8, VERDE],
    ['Buzo canguro', 92, 62, 9, CELESTE],
  ];
  return (
    <Marco titulo="Dashboard · Rentabilidad">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Qué te deja plata</p>
          <span className="text-[8.5px] text-white/45">Este mes · por producto</span>
        </div>
        <svg viewBox="0 0 256 118" className="mt-2 block w-full" fill="none">
          <path d="M22 4 V100 H252" stroke="rgba(255,255,255,0.18)" />
          <path d="M22 52 H252 M137 4 V100" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          {productos.map(([nombre, x, y, radio, color]) => (
            <g key={nombre}>
              <circle cx={x} cy={y} r={radio} fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.2" />
              <text x={x} y={y + radio + 9} textAnchor="middle" fontSize="7.5" fill="rgba(255,255,255,0.75)" className="font-sans">
                {nombre}
              </text>
            </g>
          ))}
          <text x="252" y="112" textAnchor="end" fontSize="7" fill="rgba(255,255,255,0.4)" className="font-sans">
            Vende más →
          </text>
          <text x="10" y="8" fontSize="7" fill="rgba(255,255,255,0.4)" className="font-sans" transform="rotate(-90 10 8)" textAnchor="end">
            Deja más →
          </text>
        </svg>
        <Tarjeta className="mt-1.5 flex items-start gap-2 p-2">
          <span className="mt-px flex-none" style={{ color: AMBAR }}>
            <Trazo icono="chispa" className="size-3" />
          </span>
          <p className="text-[9.5px] leading-snug text-white/75">
            La <b className="text-white">remera blanca</b> es la que más vendés y la que menos te deja: 22 % de margen contra 48 % del jean.
          </p>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** La proyección de caja: el faltante se ve antes de que llegue. */
export function DashPronostico() {
  // 6,4 de cobranzas menos 8,3 de pagos: faltan 1,9 millones.
  return (
    <Marco titulo="Dashboard · Caja que viene">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Disponible hoy</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 14,6 M</p>
          </div>
          <Pastilla color={CORAL}>El 18 faltan $ 1,9 M</Pastilla>
        </div>
        <svg viewBox="0 0 256 96" className="mt-2 block w-full" fill="none">
          <path d="M0 12 H256 M0 40 H256" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          <path d="M0 70 H256" stroke={CORAL} strokeOpacity="0.6" strokeDasharray="4 4" />
          <text x="2" y="66" fontSize="7" fill={CORAL} fillOpacity="0.9" className="font-sans">
            Cero
          </text>
          <path d="M0 34 C22 30 36 22 58 26 S92 40 112 32" stroke={CELESTE} strokeWidth="2.25" strokeLinecap="round" />
          <path d="M112 32 C132 38 150 58 176 80 S214 52 256 40" stroke={CELESTE} strokeWidth="2" strokeLinecap="round" strokeDasharray="2 5" />
          <path d="M112 8 V88" stroke="rgba(255,255,255,0.25)" strokeDasharray="2 3" />
          <circle cx="112" cy="32" r="3.5" fill="#05080f" stroke={CELESTE} strokeWidth="2" />
          <circle cx="176" cy="80" r="4" fill={CORAL} stroke="#fff" strokeWidth="1.5" />
        </svg>
        <div className="flex justify-between text-[8px] text-white/40">
          <span>1 dic</span>
          <span className="text-white/70">Hoy</span>
          <span style={{ color: CORAL }}>18 dic</span>
          <span>31 dic</span>
        </div>
        <Tarjeta className="mt-2 px-2.5 py-1">
          {[
            ['Entra · cobranzas y cheques', '$ 6,4 M', VERDE],
            ['Sale · proveedores y sueldos', '$ 8,3 M', '#fff'],
          ].map(([rotulo, valor, color], i) => (
            <p key={rotulo} className={`flex justify-between py-1.5 text-[9.5px] ${i ? 'border-t border-white/[0.07]' : ''}`}>
              <span className="text-white/55">{rotulo}</span>
              <b style={{ color }}>{valor}</b>
            </p>
          ))}
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** El reparto en vivo: dónde está cada unidad y qué entrega viene demorada. */
export function DashReparto() {
  // 23 + 3 + 1 = 27 entregas en curso.
  const unidades: [number, number, string][] = [
    [62, 30, VERDE],
    [150, 62, VERDE],
    [226, 40, VERDE],
    [108, 96, AMBAR],
    [204, 104, CORAL],
  ];
  const estados: [string, string, string][] = [
    ['23', 'En hora', VERDE],
    ['3', 'Demoradas', AMBAR],
    ['1', 'No entregada', CORAL],
  ];
  return (
    <Marco titulo="Dashboard · Reparto en vivo">
      <svg viewBox="0 0 280 132" className="block w-full" fill="none">
        <rect width="280" height="132" fill="#0c1628" />
        <path
          d="M0 30 H280 M0 62 H280 M0 96 H280 M38 0 V132 M84 0 V132 M132 0 V132 M178 0 V132 M226 0 V132"
          stroke="#182742"
          strokeWidth="5"
        />
        <path d="M-10 126 L290 14" stroke="#203354" strokeWidth="8" />
        <rect x="90" y="68" width="36" height="22" rx="3" fill="#123828" />
        <path d="M200 132 C212 108 250 100 290 86 V132 Z" fill="#102f52" />
        <path d="M38 126 H132 V96 H108" stroke={AMBAR} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 5" />
        {unidades.map(([x, y, color]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="9" fill={color} fillOpacity="0.22" className={color === VERDE ? undefined : 'respirar'} />
            <circle cx={x} cy={y} r="4.5" fill={color} stroke="#fff" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">27 entregas en curso</p>
          <EnVivo>En vivo</EnVivo>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {estados.map(([cantidad, estado, color]) => (
            <span key={estado} className="rounded-md bg-black/25 px-1.5 py-1.5 leading-tight">
              <b className="block text-[13px]" style={{ color }}>
                {cantidad}
              </b>
              <span className="block text-[8.5px] text-white/55">{estado}</span>
            </span>
          ))}
        </div>
        <Tarjeta className="mt-2 flex items-center gap-2 px-2 py-1.5">
          <Ficha color={AMBAR} icono="camion" className="size-5" />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block truncate text-[10px] font-semibold text-white">Reparto 07 · 25 minutos de demora</b>
            <span className="block truncate text-[8.5px] text-white/50">El cliente ya recibió el aviso</span>
          </span>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** Lo que ningún sistema registra: una cámara que cuenta y un sensor que avisa. */
export function DashSensores() {
  const lecturas: [ClaveDeTrazo, string, string, string, string][] = [
    ['reloj', 'Cámara de frío', '4,2 °C', 'En rango', VERDE],
    ['candado', 'Portón del depósito', 'Abierto hace 14 min', 'Avisado', AMBAR],
    ['stock', 'Dron · Pasillo 4', '2 posiciones no coinciden', 'Revisar', CORAL],
  ];
  // Las personas que detecta la cámara: una fila frente a la caja.
  const personas = [58, 92, 124, 158, 190, 222];
  return (
    <Marco titulo="Dashboard · Cámaras y sensores">
      <div className="relative">
        <svg viewBox="0 0 280 104" className="block w-full" fill="none">
          <rect width="280" height="104" fill="#0a1424" />
          <path d="M0 78 H280" stroke="#1b2a45" strokeWidth="2" />
          <path d="M0 78 L60 104 M280 78 L220 104" stroke="#16233b" />
          <rect x="8" y="34" width="34" height="44" rx="2" fill="#15233c" stroke="#243655" />
          <rect x="13" y="40" width="24" height="12" rx="1" fill="#1d3152" />
          {personas.map((x, i) => (
            <g key={x}>
              <circle cx={x + 8} cy="44" r="5" fill="#2a3d60" />
              <path d={`M${x} 78 V60 a8 8 0 0 1 16 0 V78 Z`} fill="#22344f" />
              <rect x={x - 3} y="36" width="22" height="44" rx="2" stroke={i > 3 ? AMBAR : CELESTE} strokeWidth="1" strokeDasharray={i > 3 ? undefined : '3 2'} />
            </g>
          ))}
          <circle cx="12" cy="12" r="3" fill={CORAL} className="respirar" />
          <text x="20" y="15" fontSize="7.5" fill="rgba(255,255,255,0.7)" className="font-sans">
            Local Centro · Caja 2
          </text>
        </svg>
        <span className="absolute top-1.5 right-2 rounded-full bg-black/60 px-2 py-1 text-[8.5px] font-semibold text-white">
          Fila: <b style={{ color: AMBAR }}>6 personas</b>
        </span>
      </div>
      <ul className="flex flex-col gap-1.5 p-3">
        {lecturas.map(([icono, nombre, lectura, estado, color]) => (
          <li key={nombre}>
            <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
              <Ficha color={color} icono={icono} className="size-5" />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[10px] font-semibold text-white">{nombre}</b>
                <span className="block truncate text-[8.5px] text-white/50">{lectura}</span>
              </span>
              <Pastilla color={color}>{estado}</Pastilla>
            </Tarjeta>
          </li>
        ))}
      </ul>
    </Marco>
  );
}
