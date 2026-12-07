import type { ReactNode } from 'react';
import { AMBAR, Boton, CELESTE, type ClaveDeTrazo, DEGRADADO, Ficha, HIELO, Marco, Pastilla, Tarjeta, Trazo, VERDE } from './PantallasGestion';

/**
 * Las pantallas de muestra de "Apps y desarrollo a medida".
 *
 * Acá lo que se muestra es un celular, así que varias pantallas llevan un
 * teléfono adentro del marco. A propósito no hay dos armadas igual: un antes
 * y después, tres bocetos encadenados, una app con sus conexiones, un
 * teléfono con notas a un lado, otro con notas al otro, una tabla, una ficha
 * de tienda de aplicaciones y un gráfico de uso.
 *
 * Los datos son de ejemplo y continúan los de la pantalla grande de la
 * cabecera: la app de pedidos de una distribuidora. El pedido #4821 es de
 * $ 184.300 (12 × 6.200 + 24 × 3.150 + 10 × 3.430); 312 clientes tienen la
 * app y 214 la usaron esta semana; de 1.240 pedidos al mes, 843 entran por la
 * app (68 %). Ningún dato es de un cliente.
 */

/** El marco de un teléfono, para dibujar adentro la pantalla de la app. */
export function Telefono({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative flex-none rounded-[18px] border border-white/20 bg-[#070d19] p-[5px] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.9)] ${className}`}>
      <span className="absolute top-[7px] left-1/2 h-[4px] w-7 -translate-x-1/2 rounded-full bg-white/15" aria-hidden />
      <div className="flex h-full flex-col overflow-hidden rounded-[13px] bg-[#0d1830] pt-3.5">{children}</div>
    </div>
  );
}

/** Una nota al costado de un teléfono: el ícono y qué resuelve. */
function Nota({ icono, color, titulo, texto }: { icono: ClaveDeTrazo; color: string; titulo: string; texto: string }) {
  return (
    <li className="flex items-start gap-1.5">
      <Ficha color={color} icono={icono} className="size-[20px]" />
      <span className="min-w-0 leading-tight">
        <b className="block text-[9.5px] font-semibold text-white">{titulo}</b>
        <span className="block text-[8px] leading-snug text-white/50">{texto}</span>
      </span>
    </li>
  );
}

/** El problema: la tarea de hoy, paso por paso, y la misma tarea con la app. */
export function AppProblema() {
  const hoy = ['El cliente escribe por WhatsApp', 'El vendedor lo anota', 'Lo carga en el sistema', 'Confirma el stock por teléfono'];
  return (
    <Marco titulo="Relevamiento · La tarea a resolver">
      <div className="p-3">
        <p className="text-[12.5px] font-semibold text-white">Tomar el pedido de un cliente</p>
        <div className="mt-2.5 grid grid-cols-[1.25fr_1fr] gap-2">
          <div className="rounded-[10px] border border-white/[0.08] bg-white/[0.03] p-2">
            <p className="flex items-center justify-between text-[8.5px] font-semibold" style={{ color: AMBAR }}>
              Hoy <span>25 min</span>
            </p>
            <ol className="mt-1.5 flex flex-col gap-1">
              {hoy.map((paso, i) => (
                <li key={paso} className="flex items-center gap-1.5 rounded-md bg-white/[0.05] px-1.5 py-1 text-[8.5px] leading-tight text-white/75">
                  <b className="flex-none text-white/35">{i + 1}</b>
                  {paso}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col rounded-[10px] p-2" style={{ background: `${VERDE}14`, boxShadow: `inset 0 0 0 1px ${VERDE}40` }}>
            <p className="flex items-center justify-between text-[8.5px] font-semibold" style={{ color: VERDE }}>
              Con la app <span>2 min</span>
            </p>
            <p className="mt-1.5 rounded-md bg-white/[0.07] px-1.5 py-1 text-[8.5px] leading-tight text-white/85">
              <b className="mr-1.5 text-white/35">1</b>
              El cliente pide con tu stock a la vista
            </p>
            <p className="mt-auto pt-2 text-[8px] leading-snug text-white/55">El pedido entra solo al sistema. Nadie lo vuelve a cargar.</p>
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[8.5px] text-white/45">
          <Trazo icono="clientes" className="size-3" />
          La usan: 312 clientes y 6 vendedores
        </p>
      </div>
    </Marco>
  );
}

/** El prototipo: tres bocetos encadenados, para tocar antes de construir. */
export function AppPrototipo() {
  const bocetos: [string, number[]][] = [
    ['Catálogo', [70, 100, 100, 100]],
    ['Tu pedido', [55, 100, 100, 60]],
    ['Confirmado', [40, 80, 0, 100]],
  ];
  return (
    <Marco titulo="Prototipo · App de pedidos">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Probala antes de construirla</p>
          <Pastilla color={CELESTE}>Versión 3</Pastilla>
        </div>
        <div className="mt-3 flex items-center justify-between">
          {bocetos.map(([nombre, renglones], i) => (
            <div key={nombre} className="flex items-center">
              <div>
                <div className="h-[104px] w-[62px] rounded-[10px] border border-dashed border-white/30 p-1.5">
                  <span className="mx-auto mb-2 block h-[3px] w-5 rounded-full bg-white/20" />
                  <div className="flex flex-col gap-1.5">
                    {renglones.map((ancho, j) =>
                      ancho === 0 ? (
                        <span key={j} className="mx-auto grid size-5 place-items-center rounded-full" style={{ background: `${VERDE}30`, color: VERDE }}>
                          <Trazo icono="tilde" className="size-3" />
                        </span>
                      ) : (
                        <span
                          key={j}
                          className="block h-[9px] rounded-[3px]"
                          style={{ width: `${ancho}%`, background: j === 3 ? CELESTE : 'rgba(255,255,255,0.14)', opacity: j === 3 ? 0.75 : 1 }}
                        />
                      ),
                    )}
                  </div>
                </div>
                <p className="mt-1 text-center text-[8px] text-white/55">{nombre}</p>
              </div>
              {i < bocetos.length - 1 && <span className="mx-1.5 mb-4 text-[11px] text-white/35">→</span>}
            </div>
          ))}
        </div>
        <p className="mt-2 rounded-md bg-white/[0.05] px-2 py-1.5 text-[8.5px] leading-snug text-white/65">
          <b className="text-white">Tu cambio:</b> “Que el botón de repetir el pedido esté arriba de todo.” Hecho en la versión 3.
        </p>
      </div>
    </Marco>
  );
}

/** Las conexiones: la app en el centro y, alrededor, lo que lee y escribe. */
export function AppConectada() {
  const nodos: [ClaveDeTrazo, string, string, string][] = [
    ['stock', 'Stock', '1.284 u. disponibles', CELESTE],
    ['ventas', 'Pedidos', '#4821 entró solo', VERDE],
    ['caja', 'Caja', '$ 184.300 cobrado', AMBAR],
    ['clientes', 'Clientes', 'Su lista de precios', HIELO],
  ];
  return (
    <Marco titulo="App de pedidos · Conexiones">
      <div className="p-3">
        <p className="text-[12.5px] font-semibold text-white">Lee y escribe en tu sistema</p>
        <div className="relative mt-2.5 grid grid-cols-[1fr_58px_1fr] items-center gap-x-2 gap-y-2">
          {/* Las líneas que unen la app con cada parte del sistema. */}
          <svg viewBox="0 0 256 112" className="pointer-events-none absolute inset-0 size-full" fill="none" preserveAspectRatio="none" aria-hidden>
            <path d="M92 26 H128 V56 M164 26 H128 M92 86 H128 V56 M164 86 H128" stroke="rgba(79,180,238,0.45)" strokeDasharray="3 3" />
          </svg>
          {nodos.map(([icono, nombre, dato, color], i) => (
            <Tarjeta key={nombre} className={`relative p-1.5 ${i % 2 === 0 ? 'col-start-1' : 'col-start-3'} ${i < 2 ? 'row-start-1' : 'row-start-2'}`}>
              <span className="flex items-center gap-1.5">
                <Ficha color={color} icono={icono} className="size-[18px]" />
                <b className="text-[9.5px] font-semibold text-white">{nombre}</b>
              </span>
              <span className="mt-1 block truncate text-[8px] text-white/50">{dato}</span>
            </Tarjeta>
          ))}
          <span
            className="relative col-start-2 row-span-2 row-start-1 mx-auto grid h-[58px] w-[38px] place-items-center rounded-[9px] border border-white/25 text-[8px] font-bold text-white"
            style={{ background: DEGRADADO }}
          >
            App
          </span>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-[8.5px] text-white/55">
          <i className="size-1.5 rounded-full" style={{ background: VERDE }} />
          Sincronizada hace 4 segundos. Nada se carga dos veces.
        </p>
      </div>
    </Marco>
  );
}

/** La app del cliente: el teléfono a la izquierda y lo que resuelve, al lado. */
export function AppCliente() {
  const renglones: [string, string, string][] = [
    ['Yerba', '12', '$ 74.400'],
    ['Aceite', '24', '$ 75.600'],
    ['Arroz', '10', '$ 34.300'],
  ];
  return (
    <Marco titulo="App de pedidos · Tus clientes">
      <div className="flex gap-3 p-3">
        <Telefono className="h-[196px] w-[118px]">
          <div className="flex h-full flex-col px-2 pb-2">
            <p className="text-[8px] text-white/50">Hola, Almacén Don Pepe</p>
            <span className="mt-1 flex items-center gap-1 rounded-md px-1.5 py-1 text-[8px] font-semibold" style={{ color: CELESTE, background: `${CELESTE}1f` }}>
              <Trazo icono="reloj" className="size-2.5" />
              Repetir mi último pedido
            </span>
            <ul className="mt-1.5 flex flex-col">
              {renglones.map(([producto, cantidad, monto]) => (
                <li key={producto} className="flex items-center gap-1 border-b border-white/[0.07] py-1 text-[8px] last:border-0">
                  <b className="grid size-4 flex-none place-items-center rounded-[4px] bg-white/10 text-[7.5px] text-white">{cantidad}</b>
                  <span className="min-w-0 flex-1 truncate text-white/80">{producto}</span>
                  <span className="flex-none text-white/55">{monto}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto flex items-center justify-between pb-1 text-[8.5px] text-white/60">
              Total <b className="text-[10px] text-white">$ 184.300</b>
            </p>
            <Boton className="py-1.5 text-[8.5px]">Confirmar pedido</Boton>
          </div>
        </Telefono>
        <ul className="flex min-w-0 flex-1 flex-col justify-center gap-2.5">
          <Nota icono="stock" color={CELESTE} titulo="Ve tu stock real" texto="Lo que no hay, no se puede pedir." />
          <Nota icono="clientes" color={HIELO} titulo="Sus precios" texto="Cada cliente, con su lista." />
          <Nota icono="reloj" color={VERDE} titulo="Repite en un toque" texto="El pedido de siempre, sin armarlo de nuevo." />
          <Nota icono="camion" color={AMBAR} titulo="Sigue su entrega" texto="Sabe cuándo llega sin llamar." />
        </ul>
      </div>
    </Marco>
  );
}

/** La app del equipo: las notas a la izquierda y el teléfono del reparto. */
export function AppEquipo() {
  const paradas: [string, string, boolean][] = [
    ['Almacén Don Pepe', 'Entregado · 10:12', true],
    ['Kiosco La Esquina', 'Entregado · 10:40', true],
    ['Autoservicio Sol', 'Entregado · 11:05', true],
    ['Despensa Norte', 'En camino', false],
  ];
  return (
    <Marco titulo="App de reparto · Tu equipo">
      <div className="flex gap-3 p-3">
        <ul className="flex min-w-0 flex-1 flex-col justify-center gap-2.5">
          <Nota icono="camion" color={CELESTE} titulo="Reparto" texto="La hoja de ruta y la firma de quien recibe." />
          <Nota icono="ventas" color={VERDE} titulo="Vendedores" texto="Toman el pedido en el local del cliente." />
          <Nota icono="stock" color={HIELO} titulo="Depósito" texto="Arman y controlan con el celular." />
        </ul>
        <Telefono className="h-[214px] w-[118px]">
          <div className="flex h-full flex-col px-2 pb-2">
            <p className="flex items-center justify-between text-[8.5px] font-semibold text-white">
              Reparto de hoy <span className="font-normal text-white/45">3 de 14</span>
            </p>
            <span className="mt-1 rounded-md px-1.5 py-1 text-[7.5px] leading-tight font-semibold" style={{ color: AMBAR, background: `${AMBAR}1f` }}>
              Sin señal · 3 entregas guardadas
            </span>
            <ul className="mt-1.5 flex flex-col">
              {paradas.map(([cliente, estado, hecho]) => (
                <li key={cliente} className="flex items-center gap-1.5 border-b border-white/[0.07] py-1 last:border-0">
                  <span
                    className="grid size-3.5 flex-none place-items-center rounded-full"
                    style={hecho ? { background: `${VERDE}30`, color: VERDE } : { boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)' }}
                  >
                    {hecho && <Trazo icono="tilde" className="size-2.5" />}
                  </span>
                  <span className="min-w-0 leading-tight">
                    <b className="block truncate text-[8px] font-semibold text-white">{cliente}</b>
                    <span className="block text-[7px] text-white/45">{estado}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-[7px] leading-snug text-white/45">Se envían solas cuando vuelve la señal.</p>
          </div>
        </Telefono>
      </div>
    </Marco>
  );
}

/** Un sistema a medida: el portal donde cada proveedor ve lo suyo. */
export function AppSistema() {
  const ordenes: [string, string, string, string, string][] = [
    ['OC-2291', 'Molinos del Sur', '$ 2,8 M', 'Entrega confirmada', VERDE],
    ['OC-2292', 'Envases Río', '$ 0,9 M', 'Esperando fecha', AMBAR],
    ['OC-2293', 'Aceitera Central', '$ 1,6 M', 'Factura cargada', CELESTE],
    ['OC-2294', 'Molinos del Sur', '$ 1,1 M', 'Enviada', HIELO],
  ];
  return (
    <Marco titulo="proveedores.tuempresa.com.ar">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Portal de proveedores</p>
          <span className="text-[8.5px] text-white/45">4 órdenes abiertas · $ 6,4 M</span>
        </div>
        <div className="mt-2 flex gap-1 text-[8.5px]">
          <span className="rounded-full bg-white/12 px-2 py-0.5 font-semibold text-white">Órdenes de compra</span>
          <span className="rounded-full px-2 py-0.5 text-white/50">Entregas</span>
          <span className="rounded-full px-2 py-0.5 text-white/50">Facturas</span>
        </div>
        <ul className="mt-2 flex flex-col">
          {ordenes.map(([numero, proveedor, monto, estado, color]) => (
            <li key={numero} className="grid grid-cols-[3.1rem_1fr_auto] items-center gap-2 border-b border-white/[0.07] py-1.5 last:border-0">
              <b className="text-[9px] font-semibold text-white/60">{numero}</b>
              <span className="min-w-0 leading-tight">
                <b className="block truncate text-[9.5px] font-semibold text-white">{proveedor}</b>
                <span className="block text-[8px] text-white/45">{monto}</span>
              </span>
              <Pastilla color={color}>{estado}</Pastilla>
            </li>
          ))}
        </ul>
        <p className="mt-1.5 text-[8px] text-white/45">Cada proveedor entra con su usuario y ve solo lo suyo.</p>
      </div>
    </Marco>
  );
}

/** La publicación: la ficha de la app en las tiendas, a nombre de la empresa. */
export function AppTienda() {
  const tiendas: [string, string][] = [
    ['Google Play', 'Publicada · versión 1.4'],
    ['App Store', 'Publicada · versión 1.4'],
  ];
  return (
    <Marco titulo="Publicación · Tiendas de aplicaciones">
      <div className="p-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-11 flex-none place-items-center rounded-[12px] text-[13px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(16,137,198,0.9)]" style={{ background: DEGRADADO }}>
            DN
          </span>
          <span className="min-w-0 leading-tight">
            <b className="block truncate text-[12.5px] font-semibold text-white">Distribuidora Norte · Pedidos</b>
            <span className="block text-[9px]" style={{ color: CELESTE }}>
              Distribuidora Norte S.A.
            </span>
            <span className="block text-[8px] text-white/45">Android y iPhone · Gratis para tus clientes</span>
          </span>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {tiendas.map(([tienda, estado]) => (
            <li key={tienda}>
              <Tarjeta className="flex items-center gap-2 p-2">
                <span className="grid size-5 flex-none place-items-center rounded-full" style={{ background: `${VERDE}30`, color: VERDE }}>
                  <Trazo icono="tilde" className="size-3" />
                </span>
                <b className="flex-1 text-[10px] font-semibold text-white">{tienda}</b>
                <span className="text-[8.5px] text-white/55">{estado}</span>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex items-start gap-1.5 rounded-md bg-white/[0.05] px-2 py-1.5 text-[8.5px] leading-snug text-white/65">
          <Trazo icono="candado" className="mt-px size-3 flex-none" />
          <span>
            Las cuentas de las tiendas son <b className="text-white">de tu empresa</b>. Nosotros la publicamos y la actualizamos.
          </span>
        </p>
      </div>
    </Marco>
  );
}

/** El uso: cuántos pedidos entran por la app, semana a semana. */
export function AppUso() {
  // Porcentaje de pedidos que entran por la app, las últimas ocho semanas.
  const semanas = [22, 31, 38, 47, 52, 59, 64, 68];
  const datos: [string, string][] = [
    ['312', 'clientes con la app'],
    ['214', 'la usaron esta semana'],
    ['843', 'pedidos por la app al mes'],
  ];
  return (
    <Marco titulo="App de pedidos · Uso">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Pedidos que entran por la app</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">68 %</p>
          </div>
          <Pastilla color={VERDE}>8 semanas</Pastilla>
        </div>
        <div className="mt-2 flex h-[58px] items-end gap-1.5">
          {semanas.map((valor, i) => (
            <span key={i} className="flex-1 rounded-t-[4px]" style={{ height: `${(valor / 68) * 100}%`, background: i === semanas.length - 1 ? VERDE : CELESTE, opacity: i === semanas.length - 1 ? 0.95 : 0.35 + i * 0.07 }} />
          ))}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {datos.map(([numero, rotulo]) => (
            <Tarjeta key={rotulo} className="p-2">
              <b className="block text-[13px] leading-none text-white">{numero}</b>
              <span className="mt-1 block text-[8px] leading-snug text-white/50">{rotulo}</span>
            </Tarjeta>
          ))}
        </div>
      </div>
    </Marco>
  );
}
