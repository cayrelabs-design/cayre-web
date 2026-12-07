import { AMBAR, AZUL, Boton, CELESTE, type ClaveDeTrazo, CORAL, Ficha, HIELO, Marco, Pastilla, Tarjeta, Tramos, Trazo, VERDE } from './PantallasGestion';
import { Telefono } from './PantallasApps';

/**
 * Las pantallas de muestra de dos plataformas: ValtusPOS y Valpaq.
 *
 * (Las de Valtus360 están en PantallasGestion y las de ValtusCRM en
 * PantallasCrm: son el mismo producto que muestran esos servicios.)
 *
 * Los datos son de ejemplo y continúan los de la pantalla grande de cada
 * plataforma (Vitrina.tsx):
 *
 *   ValtusPOS  una casa de ropa, Sucursal Centro, Caja 2. La venta #1284 es de
 *              $ 101.200. El turno cerró con 38 ventas por $ 1.448.000
 *              (386.400 en efectivo + 742.900 con tarjeta + 318.700 por QR).
 *              La remera básica tiene 38 unidades (17 + 12 + 9).
 *   Valpaq     1.248 envíos en el día: 986 entregados + 228 en camino + 34 con
 *              novedad. Entraron 812 por Mercado Libre, 304 por tiendas
 *              online, 104 por planilla y 28 a mano.
 *
 * Ningún dato es de un cliente.
 */

/* ══ ValtusPOS ═══════════════════════════════════════════════════════════ */

/** La venta cobrada: el comprobante y lo que pasó solo al cobrar. */
export function PosCobro() {
  const hecho: [ClaveDeTrazo, string, string][] = [
    ['factura', 'Factura B emitida', '0002-00031284 · con CAE'],
    ['stock', 'Stock descontado', '4 artículos · Sucursal Centro'],
    ['caja', 'En la caja del turno', 'Caja 2 · Tarjeta'],
  ];
  return (
    <Marco titulo="Punto de venta · Venta #1284">
      <div className="grid grid-cols-[0.9fr_1.1fr] gap-2.5 p-3">
        <div className="flex flex-col rounded-[10px] bg-white/[0.07] p-2.5 text-center">
          <span className="mx-auto grid size-7 place-items-center rounded-full" style={{ background: `${VERDE}30`, color: VERDE }}>
            <Trazo icono="tilde" className="size-4" />
          </span>
          <span className="mt-1.5 text-[8.5px] text-white/55">Cobrada</span>
          <b className="text-[17px] leading-tight tracking-tight text-white">$ 101.200</b>
          <span className="mt-auto border-t border-dashed border-white/20 pt-1.5 text-[8px] leading-snug text-white/50">
            2 Remera básica
            <br />1 Jean recto azul
            <br />1 Gorra clásica
          </span>
        </div>
        <ul className="flex flex-col justify-center gap-2">
          {hecho.map(([icono, titulo, detalle]) => (
            <li key={titulo} className="flex items-center gap-2">
              <Ficha color={CELESTE} icono={icono} className="size-[22px]" />
              <span className="min-w-0 leading-tight">
                <b className="block text-[9.5px] font-semibold text-white">{titulo}</b>
                <span className="block truncate text-[8px] text-white/50">{detalle}</span>
              </span>
            </li>
          ))}
          <li className="text-[8px] leading-snug text-white/45">Todo en un paso: nadie carga nada después.</li>
        </ul>
      </div>
    </Marco>
  );
}

/** Talle y color: la grilla de un producto, con el stock de cada combinación. */
export function PosTalles() {
  const talles = ['S', 'M', 'L', 'XL'];
  const colores: [string, string, number[]][] = [
    ['Blanco', '#f4f4f5', [4, 6, 5, 2]],
    ['Negro', '#3f3f46', [3, 5, 4, 0]],
    ['Azul', AZUL, [2, 3, 3, 1]],
  ];
  return (
    <Marco titulo="Productos · Remera básica">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">
            Remera básica <span className="font-normal text-white/50">· $ 18.900</span>
          </p>
          <Pastilla color={CELESTE}>38 en stock</Pastilla>
        </div>
        <div className="mt-2.5 grid grid-cols-[4.25rem_repeat(4,1fr)] gap-1 text-center text-[9px]">
          <span />
          {talles.map((t) => (
            <b key={t} className="pb-0.5 font-semibold text-white/50">
              {t}
            </b>
          ))}
          {colores.map(([nombre, color, stock]) => (
            <div key={nombre} className="contents">
              <span className="flex items-center gap-1.5 text-left text-[9px] text-white/80">
                <span className="size-2.5 flex-none rounded-full ring-1 ring-white/25" style={{ background: color }} />
                {nombre}
              </span>
              {stock.map((n, i) => (
                <span
                  key={i}
                  className="rounded-md py-1.5 text-[10px] font-semibold"
                  style={
                    n === 0
                      ? { color: CORAL, background: `${CORAL}1c`, boxShadow: `inset 0 0 0 1px ${CORAL}50` }
                      : n <= 2
                        ? { color: AMBAR, background: `${AMBAR}18` }
                        : { color: '#fff', background: 'rgba(255,255,255,0.07)' }
                  }
                >
                  {n}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-[8.5px] text-white/50">
          <span className="size-1.5 rounded-full" style={{ background: CORAL }} />
          Negro XL se agotó: el sistema lo avisa y no lo deja vender.
        </p>
      </div>
    </Marco>
  );
}

/** El cierre de caja: lo vendido por medio de pago y el arqueo del efectivo. */
export function PosArqueo() {
  const medios: [string, string, string][] = [
    ['Efectivo', '$ 386.400', VERDE],
    ['Tarjeta', '$ 742.900', CELESTE],
    ['QR', '$ 318.700', HIELO],
  ];
  return (
    <Marco titulo="Caja 2 · Cierre de turno">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <span className="leading-tight">
            <span className="block text-[8.5px] text-white/50">Vendido en el turno · 38 ventas</span>
            <b className="text-[19px] leading-none tracking-tight text-white">$ 1.448.000</b>
          </span>
          <Pastilla color={VERDE}>Diferencia $ 0</Pastilla>
        </div>
        <Tramos
          className="mt-2.5 h-2"
          partes={[
            [VERDE, 386],
            [CELESTE, 743],
            [HIELO, 319],
          ]}
        />
        <ul className="mt-2 grid grid-cols-3 gap-1.5">
          {medios.map(([medio, importe, color]) => (
            <li key={medio} className="rounded-lg bg-white/[0.05] px-2 py-1.5">
              <span className="flex items-center gap-1 text-[8px] text-white/55">
                <span className="size-1.5 rounded-full" style={{ background: color }} />
                {medio}
              </span>
              <b className="text-[10px] text-white">{importe}</b>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2 flex items-center gap-2 p-2">
          <Ficha color={VERDE} icono="candado" className="size-[22px]" />
          <span className="text-[8.5px] leading-snug text-white/65">
            <b className="font-semibold text-white">Arqueo ciego.</b> Sofía contó $ 386.400 sin ver cuánto esperaba el sistema.
          </span>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** El aumento de precios: antes y después, por rubro, con vuelta atrás. */
export function PosPrecios() {
  const filas: [string, string, string][] = [
    ['Remera básica', '$ 18.900', '$ 21.200'],
    ['Remera cuello V', '$ 21.900', '$ 24.500'],
    ['Remera estampada', '$ 24.900', '$ 27.900'],
  ];
  return (
    <Marco titulo="Productos · Actualizar precios">
      <div className="p-3">
        <div className="flex flex-wrap items-center gap-1.5 text-[9px]">
          <span className="rounded-full bg-white px-2 py-1 font-semibold text-[#0b1020]">Remeras</span>
          <span className="rounded-full px-2 py-1 font-semibold" style={{ color: VERDE, background: `${VERDE}20` }}>
            + 12 %
          </span>
          <span className="text-white/45">redondeo a $ 100</span>
        </div>
        <ul className="mt-2 flex flex-col">
          {filas.map(([producto, antes, despues]) => (
            <li key={producto} className="flex items-center gap-2 border-b border-white/[0.07] py-1.5 text-[9.5px] last:border-0">
              <span className="min-w-0 flex-1 truncate text-white/85">{producto}</span>
              <span className="text-white/40 line-through">{antes}</span>
              <span className="text-white/35" aria-hidden>
                →
              </span>
              <b className="w-[3.25rem] text-right text-white">{despues}</b>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center gap-2">
          <Boton className="flex-1 py-1.5 text-[9.5px]">Aplicar a 24 productos</Boton>
          <span className="text-[8.5px] font-semibold text-white/55">Deshacer</span>
        </div>
      </div>
    </Marco>
  );
}

/** El día del negocio: ventas por hora, ticket promedio y lo que no se mueve. */
export function PosReporte() {
  const horas = [22, 38, 56, 48, 30, 44, 72, 100, 64];
  return (
    <Marco titulo="Reportes · Hoy · Sucursal Centro">
      <div className="p-3">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ['$ 2.916.000', 'vendido hoy'],
            ['81', 'ventas'],
            ['$ 36.000', 'ticket promedio'],
          ].map(([numero, rotulo]) => (
            <div key={rotulo} className="rounded-lg bg-white/[0.05] px-2 py-1.5">
              <b className="block text-[11px] leading-tight whitespace-nowrap text-white">{numero}</b>
              <span className="text-[8px] text-white/50">{rotulo}</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex h-[3.25rem] items-end gap-1">
          {horas.map((alto, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-[3px]"
              style={{ height: `${alto}%`, background: alto === 100 ? VERDE : `${CELESTE}${alto > 50 ? 'cc' : '70'}` }}
            />
          ))}
        </div>
        <p className="mt-1 flex justify-between text-[7.5px] text-white/35">
          <span>10 h</span>
          <span>La hora que más vende: 17 a 18</span>
          <span>19 h</span>
        </p>
        <p className="mt-2 flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[8.5px]" style={{ color: AMBAR, background: `${AMBAR}16` }}>
          <Trazo icono="reloj" className="size-3 flex-none" />
          14 productos sin movimiento hace 60 días
        </p>
      </div>
    </Marco>
  );
}

/* ══ Valpaq ══════════════════════════════════════════════════════════════ */

/** De dónde entran los envíos: cuatro orígenes, una sola lista. */
export function ValpaqIngreso() {
  const origenes: [ClaveDeTrazo, string, string, number, string][] = [
    ['tienda', 'Mercado Libre', 'Envíos Flex', 812, CELESTE],
    ['ventas', 'Tiendas', 'Online, de clientes', 304, VERDE],
    ['reportes', 'Planilla', 'Todo de una vez', 104, HIELO],
    ['enviar', 'A mano', 'Uno por uno', 28, AMBAR],
  ];
  return (
    <Marco titulo="Envíos · Ingreso de hoy">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <p className="text-[12.5px] font-semibold text-white">1.248 envíos</p>
          <span className="text-[8.5px] text-white/45">9 de cada 10 entraron solos</span>
        </div>
        <Tramos className="mt-2 h-2" partes={origenes.map(([, , , n, color]) => [color, n] as [string, number])} />
        <ul className="mt-2.5 grid grid-cols-2 gap-1.5">
          {origenes.map(([icono, nombre, detalle, n, color]) => (
            <li key={nombre} className="flex items-center gap-1.5 rounded-lg bg-white/[0.05] p-1.5">
              <Ficha color={color} icono={icono} className="size-[22px]" />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[9px] font-semibold text-white">{nombre}</b>
                <span className="block truncate text-[7.5px] text-white/45">{detalle}</span>
              </span>
              <b className="text-[10.5px] text-white">{n}</b>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[8.5px] text-white/50">Cada envío cae solo en su zona, con su tarifa.</p>
      </div>
    </Marco>
  );
}

/** Zonas y rutas: cada zona con su chofer y cuánto lleva entregado. */
export function ValpaqRutas() {
  const zonas: [string, string, number, number, string][] = [
    ['Zona norte', 'M. Sosa', 92, 108, CELESTE],
    ['Centro', 'L. Paz', 101, 104, VERDE],
    ['Zona oeste', 'R. Díaz', 74, 96, AMBAR],
    ['Zona sur', 'J. Vera', 88, 102, HIELO],
  ];
  return (
    <Marco titulo="Rutas · Hoy · 14 en la calle">
      <div className="grid grid-cols-2 gap-1.5 p-3">
        {zonas.map(([zona, chofer, hechas, total, color]) => (
          <div key={zona} className="rounded-[10px] p-2" style={{ background: `${color}12`, boxShadow: `inset 0 0 0 1px ${color}38` }}>
            <p className="flex items-center justify-between text-[9.5px] font-semibold text-white">
              {zona}
              <Trazo icono="camion" className="size-3 text-white/45" />
            </p>
            <p className="text-[8px] text-white/50">{chofer}</p>
            <p className="mt-1.5 text-[13px] leading-none font-semibold text-white">
              {hechas}
              <span className="text-[9px] font-normal text-white/45"> / {total}</span>
            </p>
            <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full" style={{ width: `${Math.round((hechas / total) * 100)}%`, background: color }} />
            </span>
          </div>
        ))}
      </div>
    </Marco>
  );
}

/** El celular del chofer: la parada, y la prueba de que se entregó. */
export function ValpaqChofer() {
  const prueba: [ClaveDeTrazo, string][] = [
    ['foto', 'Foto del paquete'],
    ['buscar', 'Ubicación al entregar'],
    ['clientes', 'Recibió: M. Gómez'],
    ['caja', 'Cobró $ 24.500'],
  ];
  return (
    <Marco titulo="App del chofer · Zona norte">
      <div className="flex gap-3 p-3">
        <Telefono className="h-[200px] w-[116px]">
          <div className="flex h-full flex-col px-2 pb-2">
            <p className="flex items-center justify-between text-[8px] text-white/50">
              Parada 93 <span>de 108</span>
            </p>
            <b className="mt-0.5 text-[10px] leading-tight text-white">Av. Mitre 1420, 3.º B</b>
            <span className="text-[7.5px] text-white/45">Entrega de 14 a 18 h</span>
            <span className="mt-1.5 grid h-[3.25rem] place-items-center rounded-md bg-white/[0.07] text-white/35">
              <Trazo icono="foto" className="size-5" />
            </span>
            <span className="mt-1.5 flex items-center gap-1 text-[7.5px]" style={{ color: VERDE }}>
              <Trazo icono="tilde" className="size-2.5" />
              Foto y ubicación guardadas
            </span>
            <Boton className="mt-auto py-1.5 text-[8.5px]">Entregado</Boton>
            <span className="mt-1 text-center text-[7.5px] font-semibold text-white/50">No se pudo entregar</span>
          </div>
        </Telefono>
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <p className="text-[9px] font-semibold text-white">Prueba de entrega</p>
          <ul className="mt-1.5 flex flex-col gap-1.5">
            {prueba.map(([icono, texto]) => (
              <li key={texto} className="flex items-center gap-1.5 text-[8.5px] text-white/75">
                <Ficha color={CELESTE} icono={icono} className="size-[18px]" />
                {texto}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[8px] leading-snug text-white/45">Queda en el envío, con la hora. Sin papeles.</p>
        </div>
      </div>
    </Marco>
  );
}

/** Lo que ve quien espera el paquete: dónde está y cuándo llega. */
export function ValpaqSeguimiento() {
  const pasos: [string, string, boolean][] = [
    ['Colectado en la tienda', '09:10', true],
    ['En el depósito', '10:40', true],
    ['En camino', '13:05', true],
    ['Entregado', '', false],
  ];
  return (
    <Marco titulo="Seguimiento · Envío 7F3K2">
      <div className="p-3">
        <div className="rounded-[10px] p-2.5" style={{ background: `${CELESTE}16`, boxShadow: `inset 0 0 0 1px ${CELESTE}40` }}>
          <span className="text-[8.5px] text-white/60">Tu paquete de Lola Indumentaria</span>
          <b className="block text-[14px] leading-tight text-white">Llega hoy, entre las 14 y las 18</b>
          <span className="mt-0.5 block text-[8.5px]" style={{ color: CELESTE }}>
            El repartidor está a 6 paradas
          </span>
        </div>
        <ol className="relative mt-2.5 flex flex-col gap-1.5 pl-0.5">
          <span className="absolute top-1.5 bottom-1.5 left-[6.5px] w-px bg-white/15" aria-hidden />
          {pasos.map(([paso, hora, hecho]) => (
            <li key={paso} className="relative flex items-center gap-2 text-[9px]">
              <span
                className="size-[11px] flex-none rounded-full"
                style={hecho ? { background: VERDE } : { background: '#0d1830', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.3)' }}
              />
              <span className={hecho ? 'flex-1 text-white/85' : 'flex-1 text-white/40'}>{paso}</span>
              <span className="text-[8px] text-white/45">{hora}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-[8px] text-white/45">Se abre desde un enlace. No hay que instalar nada.</p>
      </div>
    </Marco>
  );
}

/** La liquidación: lo que se le paga a cada chofer, calculado solo. */
export function ValpaqLiquidacion() {
  const choferes: [string, number, string, string][] = [
    ['M. Sosa', 92, '$ 1.900', '$ 174.800'],
    ['L. Paz', 101, '$ 1.900', '$ 191.900'],
    ['R. Díaz', 74, '$ 2.100', '$ 155.400'],
    ['J. Vera', 88, '$ 2.100', '$ 184.800'],
  ];
  return (
    <Marco titulo="Liquidaciones · Choferes">
      <div className="p-3">
        <div className="flex items-center gap-1 text-[9px] font-semibold">
          <span className="rounded-full bg-white px-2.5 py-1 text-[#0b1020]">Choferes</span>
          <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-white/55">Clientes</span>
          <span className="ml-auto text-[8.5px] font-normal text-white/45">Hoy</span>
        </div>
        <div className="mt-2 grid grid-cols-[1fr_auto_auto_auto] gap-x-2.5 text-[9px]">
          {['Chofer', 'Entregas', 'Tarifa', 'A pagar'].map((c, i) => (
            <span key={c} className={`pb-1 text-[7.5px] text-white/40 ${i > 0 ? 'text-right' : ''}`}>
              {c}
            </span>
          ))}
          {choferes.map(([chofer, entregas, tarifa, total]) => (
            <div key={chofer} className="contents">
              <span className="border-t border-white/[0.07] py-1 text-white/85">{chofer}</span>
              <span className="border-t border-white/[0.07] py-1 text-right text-white/60">{entregas}</span>
              <span className="border-t border-white/[0.07] py-1 text-right text-white/45">{tarifa}</span>
              <b className="border-t border-white/[0.07] py-1 text-right text-white">{total}</b>
            </div>
          ))}
        </div>
        <p className="mt-1.5 flex items-center justify-between rounded-md px-2 py-1.5 text-[9px]" style={{ background: `${VERDE}16` }}>
          <span className="text-white/65">Lo entregado hasta ahora, por tarifa</span>
          <b style={{ color: VERDE }}>$ 706.900</b>
        </p>
      </div>
    </Marco>
  );
}
