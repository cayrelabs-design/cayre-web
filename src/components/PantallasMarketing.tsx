import type { ReactNode } from 'react';
import {
  AMBAR,
  AZUL,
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
 * Las pantallas de muestra de Marketing digital.
 *
 * Usan las mismas piezas que las de Sistemas de gestión y CRM + IA (marco,
 * tarjetas, fichas, pastillas), pero acá el protagonista es la plata: lo que
 * se invirtió, lo que se vendió y lo que quedó. A propósito no hay dos armadas
 * igual: una cascada, un embudo, dos barras que se comparan, un catálogo con
 * fotos, tres piezas en prueba, una línea de tiempo, una barra partida y un
 * buscador.
 *
 * Los datos son de ejemplo y continúan los de la pantalla grande de la
 * cabecera (la tienda de muebles): $ 420.000 invertidos, $ 3.180.000 vendidos
 * y 118 pedidos en junio, a $ 3.560 por venta. Ningún dato es de un cliente.
 *
 * No se nombra a ninguna empresa que compita con un servicio nuestro. Meta,
 * Google, Instagram, WhatsApp y MercadoPago sí: son canales y medios de pago.
 */

/** Una foto de muestra (las mismas de la tienda), recortada. */
function Miniatura({ archivo, className = '' }: { archivo: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- miniaturas ya optimizadas, las mismas del muro
    <img src={`/muestras/${archivo}.webp`} alt="" width={120} height={120} loading="lazy" decoding="async" className={`object-cover ${className}`} />
  );
}

/** La conclusión de la pantalla, en una línea. */
function Nota({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2.5 flex items-start gap-1.5 text-[9px] leading-snug text-white/55">
      <span className="mt-px flex-none text-[#4fb4ee]">
        <Trazo icono="chispa" className="size-3" />
      </span>
      {/* En un solo bloque: si no, cada negrita queda como una columna aparte. */}
      <span>{children}</span>
    </p>
  );
}

/** El resultado del mes: de lo vendido a lo que quedó, escalón por escalón. */
export function MktResultado() {
  // 3.180.000 − 1.749.000 − 420.000 = 1.011.000. Cada barra arranca donde
  // termina la anterior: 55 % de mercadería, 13,2 % de anuncios, 31,8 % queda.
  const cascada: [string, string, string, number, number][] = [
    ['Vendido por publicidad', '$ 3.180.000', CELESTE, 0, 100],
    ['Costo de la mercadería', '− $ 1.749.000', 'rgba(255,255,255,0.3)', 45, 55],
    ['Invertido en anuncios', '− $ 420.000', AMBAR, 31.8, 13.2],
    ['Lo que te quedó', '$ 1.011.000', VERDE, 0, 31.8],
  ];
  return (
    <Marco titulo="Marketing · Resultado de junio">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Te quedó, pagados los anuncios</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 1.011.000</p>
          </div>
          <Pastilla color={VERDE}>Contra tu facturación</Pastilla>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {cascada.map(([rotulo, monto, color, desde, ancho], i) => (
            <li key={rotulo}>
              <p className="flex justify-between text-[9.5px]">
                <span className={i === 3 ? 'font-semibold text-white' : 'text-white/60'}>{rotulo}</span>
                <b className="font-semibold whitespace-nowrap" style={{ color: i === 3 ? VERDE : '#fff' }}>
                  {monto}
                </b>
              </p>
              <span className="relative mt-1 block h-2 rounded-full bg-white/[0.06]">
                <span className="absolute inset-y-0 rounded-full" style={{ left: `${desde}%`, width: `${ancho}%`, background: color }} />
              </span>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-3 grid grid-cols-2 divide-x divide-white/[0.07] py-1.5 text-center">
          {[
            ['118', 'pedidos'],
            ['$ 3.560', 'costó cada venta'],
          ].map(([valor, rotulo]) => (
            <span key={rotulo} className="leading-tight">
              <b className="block text-[11.5px] text-white">{valor}</b>
              <span className="block text-[8.5px] text-white/50">{rotulo}</span>
            </span>
          ))}
        </Tarjeta>
        <Nota>
          Por cada <b className="text-white">$ 1</b> en anuncios, te quedaron <b className="text-white">$ 2,41</b>
        </Nota>
      </div>
    </Marco>
  );
}

/** La revisión de la tienda: dónde se pierde la venta, antes de traerle gente. */
export function MktDiagnostico() {
  // De 262 que empiezan a pagar compran 118: 144 se van en el último paso.
  const embudo: [string, string, number][] = [
    ['Visitas', '9.400', 100],
    ['Vieron un producto', '5.170', 86],
    ['Agregaron al carrito', '610', 72],
    ['Empezaron a pagar', '262', 58],
    ['Compraron', '118', 44],
  ];
  const hallazgos: [string, string, string][] = [
    ['El envío recién se ve al pagar', 'Arreglado', VERDE],
    ['En el teléfono tarda 6 s en abrir', 'Arreglado', VERDE],
    ['Las cuotas no están en la ficha', 'En curso', AMBAR],
  ];
  return (
    <Marco titulo="Tienda · Revisión antes de invertir">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Dónde se pierde la venta</p>
          <Pastilla color={CORAL}>144 en el último paso</Pastilla>
        </div>
        <div className="mt-2.5 flex flex-col items-center gap-1">
          {embudo.map(([paso, cantidad, ancho], i) => (
            <span
              key={paso}
              className="flex items-center justify-between rounded-md px-2 py-1 text-[9px]"
              style={{
                width: `${ancho}%`,
                background: i === 4 ? `${VERDE}26` : `rgba(79,180,238,${0.3 - i * 0.055})`,
                boxShadow: i === 4 ? `inset 0 0 0 1px ${VERDE}55` : 'inset 0 0 0 1px rgba(79,180,238,0.22)',
              }}
            >
              <span className="truncate text-white/75">{paso}</span>
              <b className="pl-2 text-white">{cantidad}</b>
            </span>
          ))}
        </div>
        <p className="mt-2.5 text-[8.5px] font-semibold tracking-[0.08em] text-white/45 uppercase">Qué encontramos</p>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {hallazgos.map(([hallazgo, estado, color]) => (
            <li key={hallazgo} className="flex items-center justify-between gap-2 text-[9.5px] text-white/80">
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="size-1 flex-none rounded-full" style={{ background: color }} />
                <span className="truncate">{hallazgo}</span>
              </span>
              <Pastilla color={color}>{estado}</Pastilla>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}

/** La venta vuelve a las plataformas: la del sitio, la del chat y la del local. */
export function MktSenal() {
  // 86 + 24 + 8 = 118 ventas. El navegador solo alcanzó a ver 83.
  const origen: [string, string, ClaveDeTrazo][] = [
    ['Tienda online', '86', 'ventas'],
    ['WhatsApp', '24', 'mensaje'],
    ['Local', '8', 'tienda'],
  ];
  const destinos: [string, ClaveDeTrazo, string][] = [
    ['Meta', 'megafono', CELESTE],
    ['Google', 'buscar', AZUL],
  ];
  return (
    <Marco titulo="Medición · Lo que ven Meta y Google">
      <div className="p-3">
        <p className="text-[12.5px] font-semibold text-white">Ventas de junio que reciben</p>
        <div className="mt-2.5 flex flex-col gap-2">
          <div>
            <p className="flex justify-between text-[9.5px] text-white/55">
              <span>Con la medición de siempre</span>
              <span>
                <b className="text-white/80">83</b> de 118
              </span>
            </p>
            <span className="mt-1 block h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <span className="block h-full w-[70%] rounded-full bg-white/30" />
            </span>
          </div>
          <div>
            <p className="flex justify-between text-[9.5px] text-white">
              <span className="font-semibold">Con tu sistema conectado</span>
              <span>
                <b style={{ color: VERDE }}>118</b> de 118
              </span>
            </p>
            <span className="mt-1 block h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <span className="block h-full w-full rounded-full" style={{ background: DEGRADADO }} />
            </span>
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {origen.map(([canal, cantidad, icono]) => (
            <span key={canal} className="rounded-md bg-black/25 px-1.5 py-1.5 leading-tight">
              <span className="flex items-center gap-1 text-[8.5px] text-white/55">
                <Trazo icono={icono} className="size-2.5" />
                {canal}
              </span>
              <b className="mt-0.5 block text-[12px] text-white">{cantidad}</b>
            </span>
          ))}
        </div>
        <ul className="mt-2 flex flex-col gap-1.5">
          {destinos.map(([nombre, icono, color]) => (
            <li key={nombre}>
              <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
                <Ficha color={color} icono={icono} className="size-5" />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block text-[10px] font-semibold text-white">{nombre}</b>
                  <span className="block text-[8.5px] text-white/50">118 ventas, cada una con su importe</span>
                </span>
                <Pastilla color={VERDE}>✓ Recibidas</Pastilla>
              </Tarjeta>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}

/** El catálogo en anuncios: se empuja lo que hay y lo que deja margen. */
export function MktCatalogo() {
  const productos: [string, string, string, string, string][] = [
    ['sofa', 'Sillón Oslo 3 cuerpos', 'Stock 14 · margen alto', 'Se anuncia', VERDE],
    ['butaca', 'Butaca Nórdica', 'Stock 9 · margen alto', 'Se anuncia', VERDE],
    ['mesa', 'Mesa ratona Roble', 'Sin stock · repone el 12', 'En pausa', CORAL],
    ['lampara', 'Lámpara de pie Arco', 'Stock 31 · margen bajo', 'No se empuja', AMBAR],
  ];
  return (
    <Marco titulo="Anuncios · Catálogo">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Qué se está anunciando</p>
          <Pastilla color={CELESTE}>Al día con tu stock</Pastilla>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {productos.map(([archivo, nombre, detalle, estado, color]) => (
            <li key={nombre}>
              <Tarjeta className="flex items-center gap-2 p-1.5">
                <Miniatura archivo={archivo} className={`size-8 flex-none rounded-md ${color === CORAL ? 'opacity-45 grayscale' : ''}`} />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10px] font-semibold text-white">{nombre}</b>
                  <span className="block truncate text-[8.5px] text-white/50">{detalle}</span>
                </span>
                <Pastilla color={color}>{estado}</Pastilla>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <Nota>
          La mesa vuelve a anunciarse <b className="text-white">sola</b> cuando entra la reposición
        </Nota>
      </div>
    </Marco>
  );
}

/** Las piezas en prueba: gana la que vende, no la que más gusta. */
export function MktCreativos() {
  const piezas: [string, string, string, string, string][] = [
    ['ambiente', 'Video', '$ 2.980', 'Ganadora', VERDE],
    ['sofa', 'Foto', '$ 3.900', 'Sigue', CELESTE],
    ['butaca', 'Carrusel', '$ 6.200', 'Se apaga', CORAL],
  ];
  return (
    <Marco titulo="Anuncios · Piezas en prueba">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Campaña Invierno</p>
          <span className="text-[8.5px] text-white/45">Costo por venta</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {piezas.map(([archivo, tipo, costo, estado, color]) => (
            <div
              key={tipo}
              className="overflow-hidden rounded-[10px] bg-white/[0.04]"
              style={{ boxShadow: `inset 0 0 0 1px ${color === VERDE ? `${VERDE}80` : 'rgba(255,255,255,0.08)'}` }}
            >
              <span className="relative block">
                <Miniatura archivo={archivo} className={`aspect-[4/5] w-full ${color === CORAL ? 'opacity-40 grayscale' : ''}`} />
                <span className="absolute top-1 left-1 rounded-full bg-black/55 px-1.5 py-0.5 text-[7.5px] font-semibold text-white">{tipo}</span>
              </span>
              <span className="block px-1.5 pt-1.5 pb-1.5 leading-tight">
                <b className="block text-[11px] text-white">{costo}</b>
                <span className="block text-[8.5px] font-semibold" style={{ color }}>
                  {estado}
                </span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 flex justify-between text-[8.5px] text-white/50">
          <span>Hacia dónde va la inversión</span>
          <span>
            <b className="text-white">70 %</b> a la ganadora
          </span>
        </p>
        <Tramos
          className="mt-1 h-1.5"
          partes={[
            [VERDE, 70],
            [CELESTE, 30],
          ]}
        />
        <Nota>
          El lunes entran <b className="text-white">piezas nuevas</b> a competir con la ganadora
        </Nota>
      </div>
    </Marco>
  );
}

/** Del anuncio a la venta: nadie espera una respuesta, y la venta vuelve. */
export function MktRespuesta() {
  const pasos: [string, ClaveDeTrazo, string, string, string][] = [
    ['21:47', 'megafono', 'Vio el anuncio «Invierno»', 'En Instagram', CELESTE],
    ['21:48', 'mensaje', 'Escribió por WhatsApp', '«¿El sillón viene en gris?»', HIELO],
    ['21:48', 'chispa', 'Le respondió el agente', 'Con stock, precio y cuotas', CELESTE],
    ['21:55', 'caja', 'Pagó $ 289.000', 'Confirmado por MercadoPago', VERDE],
    ['21:55', 'sube', 'La venta volvió a Meta', 'El anuncio aprende quién compra', AZUL],
  ];
  return (
    <Marco titulo="Marketing · De un anuncio a una venta">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Martes, con el local cerrado</p>
          <Pastilla color={VERDE}>8 minutos</Pastilla>
        </div>
        <ol className="relative mt-3 flex flex-col gap-2.5">
          <span className="absolute top-2 bottom-2 left-[2.72rem] w-px bg-white/10" aria-hidden />
          {pasos.map(([hora, icono, titulo, detalle, color]) => (
            <li key={titulo} className="relative flex items-center gap-2">
              <span className="w-7 flex-none text-right font-mono text-[8.5px] text-white/45">{hora}</span>
              <span className="relative flex-none rounded-md bg-[#0a1322]">
                <Ficha color={color} icono={icono} className="size-5" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[10px] font-semibold text-white">{titulo}</b>
                <span className="block truncate text-[8.5px] text-white/50">{detalle}</span>
              </span>
            </li>
          ))}
        </ol>
        <Nota>
          Nadie de tu equipo estaba <b className="text-white">conectado</b>
        </Nota>
      </div>
    </Marco>
  );
}

/** Los clientes que vuelven: la venta que no paga un anuncio. */
export function MktRecompra() {
  // 3.180.000 + 1.240.000 + 880.000 = 5.300.000 (60 %, 23,4 % y 16,6 %).
  const partes: [string, string, string, number][] = [
    [CELESTE, 'Publicidad', '$ 3.180.000', 60],
    [VERDE, 'Clientes que volvieron', '$ 1.240.000', 23.4],
    [HIELO, 'Llegaron solos', '$ 880.000', 16.6],
  ];
  const envios: [ClaveDeTrazo, string, string, string][] = [
    ['reloj', 'Compraron hace 60 días', '214 clientes · WhatsApp', 'Sale el lunes'],
    ['ventas', 'Dejaron el carrito', '96 clientes · correo', 'Sale solo'],
    ['tilde', 'Compraron un sillón', 'Se les ofrece la mesa', 'Sale solo'],
  ];
  return (
    <Marco titulo="Clientes · Vuelven a comprar">
      <div className="p-3">
        <p className="text-[9.5px] text-white/55">Ventas de junio</p>
        <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 5.300.000</p>
        <Tramos className="mt-2 h-2" partes={partes.map(([color, , , peso]) => [color, peso])} />
        <ul className="mt-2 flex flex-col gap-1">
          {partes.map(([color, nombre, monto], i) => (
            <li key={nombre} className="flex items-center justify-between text-[9.5px]">
              <span className={`flex items-center gap-1.5 ${i === 1 ? 'font-semibold text-white' : 'text-white/60'}`}>
                <i className="size-1.5 rounded-full" style={{ background: color }} />
                {nombre}
              </span>
              <b className="font-semibold" style={{ color: i === 1 ? VERDE : '#fff' }}>
                {monto}
              </b>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 text-[8.5px] font-semibold tracking-[0.08em] text-white/45 uppercase">Mensajes a tu propia base</p>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {envios.map(([icono, quienes, detalle, cuando]) => (
            <li key={quienes} className="flex items-center gap-2">
              <Ficha color={VERDE} icono={icono} className="size-5" />
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[9.5px] font-semibold text-white">{quienes}</b>
                <span className="block truncate text-[8.5px] text-white/50">{detalle}</span>
              </span>
              <span className="text-[8px] font-semibold whitespace-nowrap text-[#4fb4ee]">{cuando}</span>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}

/** Cuando te buscan: el anuncio, el mapa, la respuesta de la IA y el resultado. */
export function MktBusqueda() {
  return (
    <Marco titulo="Búsqueda · Cómo te encuentran">
      <div className="p-3">
        <p className="flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 text-[10px] text-white">
          <span className="text-white/45">
            <Trazo icono="buscar" className="size-3" />
          </span>
          sillón 3 cuerpos zona norte
        </p>
        <Tarjeta className="mt-2 p-2">
          <p className="flex items-center gap-1 text-[8.5px] font-semibold text-[#4fb4ee]">
            <Trazo icono="chispa" className="size-2.5" />
            Respuesta con inteligencia artificial
          </p>
          <p className="mt-1 text-[9.5px] leading-snug text-white/75">
            Para un living chico, <b className="rounded bg-[#4fb4ee]/20 px-1 text-[#a9defa]">Oslo Home</b> tiene sillones de 3 cuerpos con envío en 48 horas…
          </p>
        </Tarjeta>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {(
            [
              ['megafono', 'Sillón Oslo · 6 cuotas sin interés', 'oslohome.com.ar', 'Anuncio', AMBAR],
              ['tienda', 'Oslo Home · Muebles', '★ 4,8 · Abierto hasta las 19', 'Mapa', VERDE],
              ['buscar', 'Sillones de 3 cuerpos', 'oslohome.com.ar › sillones', 'Puesto 2', CELESTE],
            ] as [ClaveDeTrazo, string, string, string, string][]
          ).map(([icono, titulo, detalle, donde, color]) => (
            <li key={titulo}>
              <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
                <Ficha color={color} icono={icono} className="size-5" />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10px] font-semibold text-white">{titulo}</b>
                  <span className="block truncate text-[8.5px] text-white/50">{detalle}</span>
                </span>
                <Pastilla color={color}>{donde}</Pastilla>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <Nota>
          Aparecés en <b className="text-white">4 lugares</b> de la misma búsqueda
        </Nota>
      </div>
    </Marco>
  );
}
