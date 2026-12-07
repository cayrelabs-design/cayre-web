import {
  AMBAR,
  AZUL,
  Boton,
  CELESTE,
  type ClaveDeTrazo,
  CORAL,
  DEGRADADO,
  Ficha,
  HIELO,
  Marco,
  Pastilla,
  Tarjeta,
  Tramos,
  Trazo,
  VERDE,
} from './PantallasGestion';

/**
 * Las pantallas de muestra de Consultoría.
 *
 * Acá no se muestra un sistema: se muestra el trabajo. Cada pantalla es una
 * hoja del diagnóstico, con las mismas piezas que las de los otros servicios
 * (marco, tarjetas, fichas, pastillas). A propósito no hay dos armadas igual:
 * una línea de tiempo, un histograma, una barra partida, tres columnas, unas
 * etapas, unas citas, una propuesta y un antes y después.
 *
 * Los datos son de ejemplo y continúan los de la pantalla grande de la
 * cabecera: 14 procesos relevados en 9 entrevistas de 3 sectores; el pedido
 * pasa por venta (2 min), stock (1 h 40), facturación (35 min), despacho
 * (1 día) y cobranza (12 días); se carga dos veces y la factura se hace a mano;
 * el plan tiene tres etapas en tres meses y empieza por unificar el stock.
 * Ningún dato es de un cliente.
 */

/** El circuito: cada paso con quién lo hace, con qué y cuánto tarda. */
export function ConsCircuito() {
  const pasos: [ClaveDeTrazo, string, string, string, boolean][] = [
    ['ventas', 'Venta', 'Ventas · Tienda online', '2 min', false],
    ['stock', 'Stock', 'Depósito · Lo carga de nuevo, a mano', '1 h 40', true],
    ['factura', 'Facturación', 'Administración · Al final del día', '35 min', true],
    ['camion', 'Despacho', 'Depósito · Avisa por WhatsApp', '1 día', false],
    ['clientes', 'Cobranza', 'Administración · Planilla', '12 días', false],
  ];
  return (
    <Marco titulo="Diagnóstico · El circuito de un pedido">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Del pedido a la cobranza</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">13 días</p>
          </div>
          <Pastilla color={CELESTE}>14 procesos relevados</Pastilla>
        </div>
        <ul className="relative mt-2.5 flex flex-col gap-1.5">
          <span className="absolute top-3 bottom-3 left-[11px] w-px bg-white/15" aria-hidden />
          {pasos.map(([icono, paso, detalle, tiempo, alerta]) => (
            <li key={paso} className="relative flex items-center gap-2">
              {/* El fondo opaco tapa la línea que une los pasos. */}
              <span className="flex-none rounded-md bg-[#0a1322]">
                <Ficha color={alerta ? AMBAR : CELESTE} icono={icono} className="size-[23px]" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block text-[10px] font-semibold text-white">{paso}</b>
                <span className="block truncate text-[8.5px]" style={{ color: alerta ? AMBAR : 'rgba(255,255,255,0.5)' }}>
                  {detalle}
                </span>
              </span>
              <b className="flex-none text-[10px] whitespace-nowrap" style={{ color: alerta ? AMBAR : '#fff' }}>
                {tiempo}
              </b>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}

/** El punto de partida: medido sobre los pedidos reales, no sobre opiniones. */
export function ConsMedicion() {
  // Cuántos pedidos tardan cada tramo de tiempo en llegar a la factura.
  const barras: [number, boolean][] = [
    [12, false],
    [22, false],
    [34, false],
    [46, true],
    [38, true],
    [26, true],
    [16, true],
    [9, true],
  ];
  const datos: [string, string][] = [
    ['2', 'veces se carga cada pedido'],
    ['31', 'ventas caídas al mes por falta de stock'],
    ['12 días', 'tarda en cobrarse'],
  ];
  return (
    <Marco titulo="Diagnóstico · Punto de partida">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Con tus números</p>
          <span className="text-[8.5px] text-white/45">1.240 pedidos · 3 meses</span>
        </div>
        <p className="mt-2 text-[9px] text-white/55">Cuánto tarda un pedido en facturarse</p>
        <svg viewBox="0 0 256 74" className="mt-1 block w-full" fill="none">
          <path d="M0 62 H256" stroke="rgba(255,255,255,0.18)" />
          {barras.map(([alto, lento], i) => (
            <rect key={i} x={6 + i * 31} y={62 - alto} width="23" height={alto} rx="3" fill={lento ? AMBAR : CELESTE} fillOpacity={lento ? 0.85 : 0.7} />
          ))}
          <path d="M97 0 V62" stroke="#fff" strokeOpacity="0.5" strokeDasharray="2 3" />
          <text x="102" y="8" fontSize="7.5" fill="rgba(255,255,255,0.8)" className="font-sans">
            La mitad tarda más de 2 h 15
          </text>
          <text x="6" y="72" fontSize="7" fill="rgba(255,255,255,0.4)" className="font-sans">
            15 min
          </text>
          <text x="250" y="72" textAnchor="end" fontSize="7" fill="rgba(255,255,255,0.4)" className="font-sans">
            +4 h
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {datos.map(([numero, rotulo]) => (
            <Tarjeta key={rotulo} className="p-2">
              <b className="block text-[13px] leading-none whitespace-nowrap text-white">{numero}</b>
              <span className="mt-1 block text-[8px] leading-snug text-white/50">{rotulo}</span>
            </Tarjeta>
          ))}
        </div>
      </div>
    </Marco>
  );
}

/** El costo: cada problema, en pesos por mes y ordenado de mayor a menor. */
export function ConsCosto() {
  // 3,4 + 1,2 + 0,9 + 0,4 = 5,9 millones.
  const fugas: [string, string, string, string, number][] = [
    [CORAL, 'Ventas caídas por falta de stock', '31 pedidos al mes', '$ 3,4 M', 3.4],
    [AMBAR, 'Horas de carga doble', '96 horas al mes', '$ 1,2 M', 1.2],
    [CELESTE, 'Cobranza demorada', '12 días para cobrar', '$ 0,9 M', 0.9],
    [HIELO, 'Facturas rehechas', '18 facturas al mes', '$ 0,4 M', 0.4],
  ];
  return (
    <Marco titulo="Diagnóstico · Lo que cuesta hoy">
      <div className="p-3">
        <p className="text-[9.5px] text-white/55">Se pierde por mes</p>
        <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 5,9 M</p>
        <Tramos className="mt-2 h-2" partes={fugas.map(([color, , , , peso]) => [color, peso])} />
        <ul className="mt-2.5 flex flex-col">
          {fugas.map(([color, nombre, detalle, monto]) => (
            <li key={nombre} className="flex items-center gap-2 border-b border-white/[0.07] py-1.5 last:border-0">
              <i className="size-2 flex-none rounded-full" style={{ background: color }} />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[9.5px] font-semibold text-white">{nombre}</b>
                <span className="block text-[8px] text-white/45">{detalle}</span>
              </span>
              <b className="flex-none text-[10px] text-white">{monto}</b>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}

/** Las prioridades: qué automatizar, qué simplificar y qué dejar como está. */
export function ConsPrioridad() {
  const columnas: [string, string, string[]][] = [
    ['Automatizar', VERDE, ['Carga del pedido', 'Factura', 'Aviso de envío']],
    ['Simplificar', AMBAR, ['Descuentos', 'Armado']],
    ['Dejar como está', HIELO, ['Lista de precios', 'Compras']],
  ];
  return (
    <Marco titulo="Diagnóstico · Prioridades">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Qué hacer con cada cosa</p>
          <span className="text-[8.5px] text-white/45">7 procesos</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {columnas.map(([titulo, color, procesos]) => (
            <div key={titulo} className="rounded-[10px] border border-white/[0.08] bg-white/[0.03] p-1.5">
              <p className="flex items-center justify-between text-[8px] font-semibold" style={{ color }}>
                <span className="truncate">{titulo}</span>
                <span className="flex-none text-white/40">{procesos.length}</span>
              </p>
              <ul className="mt-1.5 flex min-h-[78px] flex-col gap-1">
                {procesos.map((proceso) => (
                  <li
                    key={proceso}
                    className="rounded-md px-1.5 py-1.5 text-[8px] leading-tight font-medium text-white"
                    style={{ background: `${color}1f`, boxShadow: `inset 2px 0 0 ${color}` }}
                  >
                    {proceso}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Tarjeta className="mt-2 flex items-start gap-2 p-2">
          <span className="mt-px flex-none text-[#4fb4ee]">
            <Trazo icono="chispa" className="size-3" />
          </span>
          <p className="text-[9.5px] leading-snug text-white/75">
            <b className="text-white">Por dónde empezar:</b> unificar el stock. Destraba todo lo demás.
          </p>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** El plan: tres etapas, cada una con lo que resuelve y cuándo se entrega. */
export function ConsPlan() {
  const etapas: [string, string, string][] = [
    ['Stock unificado', 'Resuelve el pedido cargado dos veces', 'Semana 4'],
    ['Facturación automática', 'Resuelve la factura hecha a mano', 'Semana 7'],
    ['Tienda y CRM conectados', 'Resuelve el aviso al cliente', 'Semana 12'],
  ];
  return (
    <Marco titulo="Plan · Por etapas">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Tres etapas, con fecha</p>
          <Pastilla color={VERDE}>3 meses</Pastilla>
        </div>
        <ol className="mt-2.5 flex flex-col gap-1.5">
          {etapas.map(([nombre, resuelve, entrega], i) => (
            <li
              key={nombre}
              className="flex items-center gap-2 rounded-[10px] p-2"
              style={
                i === 0
                  ? { background: `${AZUL}26`, boxShadow: `inset 0 0 0 1px ${CELESTE}66` }
                  : { background: 'rgba(255,255,255,0.04)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)' }
              }
            >
              <span
                className="grid size-6 flex-none place-items-center rounded-full text-[10px] font-bold text-white"
                style={i === 0 ? { background: DEGRADADO } : { background: 'rgba(255,255,255,0.1)' }}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[10px] font-semibold text-white">{nombre}</b>
                <span className="block truncate text-[8.5px] text-white/50">{resuelve}</span>
              </span>
              <span className="flex-none text-right leading-tight">
                <span className="block text-[7.5px] text-white/40">Entrega</span>
                <b className="block text-[9px] whitespace-nowrap text-white">{entrega}</b>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 flex items-center gap-1.5 text-[9px] text-white/55">
          <span className="flex-none text-[#3dd68c]">
            <Trazo icono="tilde" className="size-3" />
          </span>
          <span>
            Cada etapa <b className="text-white">sirve por sí sola</b>
          </span>
        </p>
      </div>
    </Marco>
  );
}

/** Las entrevistas: lo que cuenta la gente que hace el trabajo todos los días. */
export function ConsEquipo() {
  // 3 + 3 + 3 = 9 entrevistas.
  const voces: [string, string, string, string][] = [
    ['#c98a5b', 'SR', 'Ventas', 'Cargo el pedido en la tienda y después otra vez en el sistema.'],
    [AZUL, 'MG', 'Depósito', 'El stock de la planilla nunca coincide con la estantería.'],
    ['#0b7a52', 'LP', 'Administración', 'Facturo todo junto a las seis de la tarde.'],
  ];
  return (
    <Marco titulo="Relevamiento · Entrevistas">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">9 entrevistas</p>
          <div className="flex gap-1 text-[8px] font-semibold text-white/60">
            {['Ventas 3', 'Depósito 3', 'Adm. 3'].map((sector) => (
              <span key={sector} className="rounded-full bg-white/[0.08] px-1.5 py-1 leading-none">
                {sector}
              </span>
            ))}
          </div>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {voces.map(([color, iniciales, sector, cita]) => (
            <li key={iniciales} className="flex items-start gap-2">
              <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full text-[8.5px] font-bold text-white" style={{ background: color }}>
                {iniciales}
              </span>
              <div className="min-w-0 flex-1 rounded-[12px] rounded-tl-[4px] border border-white/[0.08] bg-white/[0.06] px-2.5 py-1.5">
                <p className="text-[8px] font-semibold text-[#4fb4ee]">{sector}</p>
                <p className="mt-0.5 text-[9.5px] leading-snug text-white/85">«{cita}»</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}

/** La propuesta: qué entra, qué no entra y cuándo se entrega. Sin precio. */
export function ConsAlcance() {
  const incluye = ['Un solo stock para la tienda y el local', 'Tus 2.400 productos, pasados por nosotros', 'Capacitación de ventas y de depósito'];
  return (
    <Marco titulo="Propuesta · Etapa 1">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div className="leading-tight">
            <p className="text-[12.5px] font-semibold text-white">Stock unificado</p>
            <p className="text-[8.5px] text-white/50">Entrega: semana 4</p>
          </div>
          <Pastilla color={VERDE}>Alcance cerrado</Pastilla>
        </div>
        <Tarjeta className="mt-2.5 px-2.5 py-2">
          <p className="text-[8px] font-semibold tracking-wide text-white/40 uppercase">Incluye</p>
          <ul className="mt-1 flex flex-col gap-1">
            {incluye.map((renglon) => (
              <li key={renglon} className="flex items-start gap-1.5 text-[9.5px] leading-snug text-white/85">
                <span className="mt-px flex-none text-[#3dd68c]">
                  <Trazo icono="tilde" className="size-3" />
                </span>
                {renglon}
              </li>
            ))}
          </ul>
          <p className="mt-2 border-t border-white/[0.07] pt-1.5 text-[8px] font-semibold tracking-wide text-white/40 uppercase">No incluye</p>
          <p className="mt-1 flex items-start gap-1.5 text-[9.5px] leading-snug text-white/55">
            <span className="flex-none">—</span>
            Facturación automática: va en la etapa 2
          </p>
        </Tarjeta>
        <Boton className="mt-2.5 py-2 text-[10px]">Aprobar la etapa 1</Boton>
      </div>
    </Marco>
  );
}

/** El seguimiento: los mismos indicadores del punto de partida, vueltos a medir. */
export function ConsSeguimiento() {
  const indicadores: [string, string, string, number][] = [
    ['Del pedido a la factura', '2 h 15', '4 min', 6],
    ['Cargas por pedido', '2', '1', 50],
    ['Ventas caídas por falta de stock', '31', '6', 19],
  ];
  return (
    <Marco titulo="Seguimiento · Antes y después">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Volvimos a medir</p>
          <span className="text-[8.5px] text-white/45">Etapas 1 y 2 · a los 60 días</span>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {indicadores.map(([nombre, antes, despues, ancho]) => (
            <li key={nombre}>
              <Tarjeta className="p-2">
                <p className="text-[9px] text-white/60">{nombre}</p>
                <p className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-[10px] text-white/40 line-through">{antes}</span>
                  <span className="text-[9px] text-white/40">→</span>
                  <b className="text-[13px] leading-none text-white">{despues}</b>
                </p>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/[0.1]">
                  <span className="block h-full rounded-full" style={{ width: `${ancho}%`, background: VERDE }} />
                </span>
              </Tarjeta>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}
