import type { ReactNode } from 'react';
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
  Trazo,
  VERDE,
} from './PantallasGestion';

/**
 * Las pantallas de muestra de CRM + IA.
 *
 * Usan las mismas piezas que las de Sistemas de gestión (marco, tarjetas,
 * fichas, pastillas), pero acá el protagonista es la conversación: burbujas,
 * un pedido que se arma adentro del chat, la ficha del cliente, el banco de
 * pruebas del agente. A propósito no hay dos armadas igual.
 *
 * Los datos son de ejemplo y continúan los de gestión: el jean de $ 48.900 es
 * el del punto de venta, Casa Alba Deco debe los mismos $ 674.600 de su cuenta
 * corriente y su crédito es el de $ 3.000.000. Ningún dato es de un cliente.
 *
 * No se nombra a ninguna empresa que compita con un servicio nuestro. WhatsApp,
 * Instagram, Mercado Libre, Meta, Google y MercadoPago sí: son canales y
 * medios de pago.
 */

/** Lo que escribe el cliente. */
function Entra({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`w-fit max-w-[82%] rounded-[12px] rounded-bl-[4px] border border-white/[0.08] bg-white/[0.07] px-2.5 py-1.5 text-[10px] leading-snug text-white/85 ${className}`}>
      {children}
    </p>
  );
}

/** Lo que contesta el agente. */
function Sale({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`ml-auto w-fit max-w-[84%] rounded-[12px] rounded-br-[4px] px-2.5 py-1.5 text-[10px] leading-snug font-medium text-white ${className}`}
      style={{ background: DEGRADADO }}
    >
      {children}
    </p>
  );
}

/** El pie que dice quién está atendiendo. */
function PieDeAgente({ children }: { children: ReactNode }) {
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

/** La bandeja: todos los canales y todo el equipo en una lista. */
export function CrmBandeja() {
  const conversaciones: [string, string, string, string, ClaveDeTrazo, string, string, string][] = [
    ['#c98a5b', 'CM', 'Carla M.', '¿Tienen el jean recto en 42?', 'mensaje', VERDE, 'Atiende la IA', '14:32'],
    [AZUL, 'CA', 'Casa Alba Deco', 'Mandame el pedido de siempre', 'mensaje', VERDE, 'Pedido armado', '14:28'],
    ['#8b5fbf', 'SD', '@sofi.deco', '¿Precio de la gorra blanca?', 'foto', '#e06fb0', 'Atiende la IA', '14:20'],
    ['#b98a12', 'JP', 'JUANPEREZ88', '¿Hacen factura A?', 'ventas', AMBAR, 'Atiende la IA', '14:11'],
    ['#0b7a52', 'MG', 'Martín G.', 'Quiero hablar con alguien', 'mensaje', CELESTE, 'Pasó a Lucía', '14:05'],
  ];
  return (
    <Marco titulo="CRM · Bandeja">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Conversaciones</p>
          <Pastilla color={CELESTE}>48 hoy</Pastilla>
        </div>
        <div className="mt-2 flex gap-1 text-[8.5px] font-semibold">
          {['Todas', 'WhatsApp', 'Instagram', 'Mercado Libre'].map((filtro, i) => (
            <span key={filtro} className={`rounded-full px-2 py-1 ${i === 0 ? 'bg-white/10 text-white' : 'text-white/50'}`}>
              {filtro}
            </span>
          ))}
        </div>
        <ul className="mt-2 flex flex-col gap-1.5">
          {conversaciones.map(([color, sigla, nombre, mensaje, icono, colorCanal, estado, hora]) => (
            <li key={sigla}>
              <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
                <span className="relative flex-none">
                  <span className="grid size-6 place-items-center rounded-full text-[8px] font-bold text-white" style={{ background: color }}>
                    {sigla}
                  </span>
                  <span
                    className="absolute -right-1 -bottom-1 grid size-3 place-items-center rounded-full text-white ring-2 ring-[#0b1322]"
                    style={{ background: colorCanal }}
                  >
                    <Trazo icono={icono} className="size-2" />
                  </span>
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10px] font-semibold text-white">{nombre}</b>
                  <span className="block truncate text-[8.5px] text-white/50">{mensaje}</span>
                </span>
                <span className="flex flex-none flex-col items-end gap-0.5">
                  <span className="font-mono text-[8.5px] text-white/45">{hora}</span>
                  <span className="text-[8px] font-semibold whitespace-nowrap text-[#4fb4ee]">{estado}</span>
                </span>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <PieDeAgente>
          El agente atiende <b className="text-white">41</b> y tu equipo, las <b className="text-white">7</b> que piden una persona
        </PieDeAgente>
      </div>
    </Marco>
  );
}

/** El agente contesta con el stock y el precio reales, también a un audio. */
export function CrmAgente() {
  const onda = [5, 9, 13, 7, 11, 15, 8, 12, 6, 10, 14, 7, 9, 5];
  return (
    <Marco titulo="WhatsApp · Carla M.">
      <div className="p-3">
        <div className="w-fit max-w-[86%] rounded-[12px] rounded-bl-[4px] border border-white/[0.08] bg-white/[0.07] px-2.5 py-2">
          <div className="flex items-center gap-2">
            <span className="grid size-5 flex-none place-items-center rounded-full bg-white/15 text-[7px] text-white">▶</span>
            <span className="flex items-center gap-[2px]" aria-hidden>
              {onda.map((alto, i) => (
                <i key={i} className="w-[2px] rounded-full bg-white/55" style={{ height: alto }} />
              ))}
            </span>
            <span className="font-mono text-[8.5px] text-white/50">0:06</span>
          </div>
          <p className="mt-1.5 border-t border-white/[0.08] pt-1.5 text-[9px] leading-snug text-white/60">
            «¿Tienen el jean recto azul en 42?»
          </p>
        </div>
        <Sale className="mt-1.5">Sí, Carla. Queda en 42 y lo tenés hoy mismo:</Sale>
        <Tarjeta className="mt-1.5 ml-auto flex max-w-[90%] items-center gap-2 p-1.5">
          <span
            className="size-11 flex-none rounded-lg"
            style={{ background: 'linear-gradient(140deg, #1c4a7a, #2f6fa8 55%, #7fb6e2)' }}
            aria-hidden
          />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block truncate text-[10px] font-semibold text-white">Jean recto azul · 42</b>
            <b className="block text-[11.5px] text-white">$ 48.900</b>
            <span className="mt-0.5 block">
              <Pastilla color={VERDE}>6 en stock</Pastilla>
            </span>
          </span>
        </Tarjeta>
        <Entra className="mt-1.5">Dale, lo quiero 🙌</Entra>
        <PieDeAgente>
          Agente de IA · respondió en <b className="text-white">4 s</b> con tu stock real
        </PieDeAgente>
      </div>
    </Marco>
  );
}

/** La venta se cierra adentro del chat: pedido, pago, cobro y factura. */
export function CrmVenta() {
  // 48.900 + 4.500 = 53.400.
  const hecho = ['Stock reservado', 'Cobro registrado', 'Factura B enviada'];
  return (
    <Marco titulo="WhatsApp · Carla M.">
      <div className="p-3">
        <Sale>Listo, te armé el pedido. Pagás desde acá:</Sale>
        <Tarjeta className="mt-1.5 ml-auto max-w-[92%] overflow-hidden">
          <div className="px-2.5 pt-2">
            <p className="flex items-center justify-between">
              <b className="text-[10.5px] font-semibold text-white">Pedido #4823</b>
              <Pastilla color={VERDE}>✓ Pagado</Pastilla>
            </p>
            {[
              ['Jean recto azul · 42', '$ 48.900'],
              ['Envío a domicilio', '$ 4.500'],
            ].map(([rotulo, valor]) => (
              <p key={rotulo} className="mt-1.5 flex justify-between text-[9.5px]">
                <span className="text-white/60">{rotulo}</span>
                <span className="text-white">{valor}</span>
              </p>
            ))}
            <p className="mt-1.5 flex items-end justify-between border-t border-white/[0.08] pt-1.5">
              <span className="text-[9px] text-white/55">Total</span>
              <b className="text-[15px] leading-none tracking-tight text-white">$ 53.400</b>
            </p>
          </div>
          <p className="mt-2 flex items-center justify-center gap-1.5 bg-white/[0.06] py-1.5 text-[9px] font-semibold text-[#4fb4ee]">
            Pago confirmado por MercadoPago · 14:36
          </p>
        </Tarjeta>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {hecho.map((paso) => (
            <li key={paso} className="flex items-center gap-2 text-[9.5px] text-white/80">
              <span className="grid size-4 flex-none place-items-center rounded-full bg-[#3dd68c]/20 text-[#3dd68c]">
                <Trazo icono="tilde" className="size-2.5" />
              </span>
              {paso}
              <span className="ml-auto font-mono text-[8.5px] text-white/40">solo</span>
            </li>
          ))}
        </ul>
        <PieDeAgente>
          Nadie de tu equipo tuvo que <b className="text-white">tocar nada</b>
        </PieDeAgente>
      </div>
    </Marco>
  );
}

/** La ficha: quién es el cliente, cuánto debe y por qué conviene escribirle hoy. */
export function CrmFicha() {
  // 3.000.000 de crédito − 674.600 de saldo = 2.325.400 disponibles.
  return (
    <Marco titulo="CRM · Casa Alba Deco">
      <div className="p-3">
        <div className="flex items-center gap-2">
          <span className="grid size-7 flex-none place-items-center rounded-full text-[9.5px] font-bold text-white" style={{ background: DEGRADADO }}>
            CA
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block text-[11.5px] text-white">Casa Alba Deco</b>
            <span className="block text-[8.5px] text-white/50">Mayorista · Lista de precios 2</span>
          </span>
          <span className="flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8.5px] font-semibold" style={{ color: AMBAR, background: `${AMBAR}22`, boxShadow: `inset 0 0 0 1px ${AMBAR}45` }}>
            <Trazo icono="llama" className="size-2.5" />
            Caliente
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          <Tarjeta className="p-2">
            <p className="text-[8.5px] text-white/50">Debe hoy</p>
            <p className="text-[12.5px] leading-tight font-bold text-white">$ 674.600</p>
          </Tarjeta>
          <Tarjeta className="p-2">
            <p className="text-[8.5px] text-white/50">Crédito libre</p>
            <p className="text-[12.5px] leading-tight font-bold text-[#3dd68c]">$ 2.325.400</p>
          </Tarjeta>
        </div>
        <p className="mt-2.5 text-[8.5px] font-semibold tracking-[0.08em] text-white/45 uppercase">Por qué está caliente</p>
        <ul className="mt-1.5 flex flex-col gap-1">
          {['Pidió precios dos veces esta semana', 'Compra cada 20 días: le toca', 'Abrió la última lista de precios'].map((razon) => (
            <li key={razon} className="flex items-center gap-1.5 text-[9.5px] text-white/75">
              <span className="size-1 flex-none rounded-full bg-[#f5a524]" />
              {razon}
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2.5 flex items-start gap-2 p-2">
          <span className="mt-px text-[#4fb4ee]">
            <Trazo icono="chispa" className="size-3" />
          </span>
          <p className="text-[9.5px] leading-snug text-white/75">
            Le ofrezco <b className="text-white">su pedido de siempre</b>, con su lista de precios.
          </p>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** El banco de pruebas: el agente no se enciende sin aprobar. */
export function CrmPruebas() {
  const casos: [string, string][] = [
    ['Preguntan por un producto sin stock', 'Ofrece uno parecido que sí hay'],
    ['Piden un descuento fuera de regla', 'Pasa la conversación a una persona'],
    ['Preguntan algo ajeno al negocio', 'No contesta y vuelve al tema'],
  ];
  return (
    <Marco titulo="Agente de IA · Banco de pruebas">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Pruebas aprobadas</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">
              24 <span className="text-[12px] font-semibold text-white/45">de 24</span>
            </p>
          </div>
          <Pastilla color={VERDE}>✓ Listo para encender</Pastilla>
        </div>
        <span className="mt-2 flex gap-[3px]" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} className="h-1.5 flex-1 rounded-full bg-[#3dd68c]" />
          ))}
        </span>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {casos.map(([caso, respuesta]) => (
            <li key={caso}>
              <Tarjeta className="flex items-center gap-2 px-2 py-1.5">
                <span className="grid size-4 flex-none place-items-center rounded-full bg-[#3dd68c]/20 text-[#3dd68c]">
                  <Trazo icono="tilde" className="size-2.5" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[9.5px] font-semibold text-white">{caso}</b>
                  <span className="block truncate text-[8.5px] text-white/50">{respuesta}</span>
                </span>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 flex items-center justify-between rounded-full border border-white/10 bg-black/25 py-1 pr-1 pl-3">
          <span className="text-[9.5px] font-semibold text-white">Agente encendido</span>
          <span className="flex h-4 w-7 items-center justify-end rounded-full p-0.5" style={{ background: DEGRADADO }}>
            <i className="size-3 rounded-full bg-white" />
          </span>
        </div>
      </div>
    </Marco>
  );
}

/** El embudo: cada venta con su etapa, y el seguimiento que sale solo. */
export function CrmEmbudo() {
  const columnas: [string, string, string, [string, string][]][] = [
    ['Nuevo', '12', CELESTE, [['Carla M.', '$ 53.400'], ['@sofi.deco', '$ 14.500']]],
    ['Cotizado', '7', AMBAR, [['Casa Alba', '$ 1,5 M'], ['Tienda Lía', '$ 380.000']]],
    ['Ganado', '5', VERDE, [['Bazar Sur', '$ 920.000'], ['Martín G.', '$ 48.900']]],
  ];
  return (
    <Marco titulo="CRM · Embudo de ventas">
      <div className="p-3">
        <div className="grid grid-cols-3 gap-1.5">
          {columnas.map(([etapa, cantidad, color, tarjetas]) => (
            <div key={etapa} className="min-w-0">
              <p className="flex items-center justify-between text-[8.5px] font-semibold text-white/70">
                <span className="flex items-center gap-1">
                  <i className="size-1.5 rounded-full" style={{ background: color }} />
                  {etapa}
                </span>
                <span className="text-white/40">{cantidad}</span>
              </p>
              <span className="mt-1 block h-[2px] rounded-full" style={{ background: color }} />
              <div className="mt-1.5 flex flex-col gap-1">
                {tarjetas.map(([nombre, monto]) => (
                  <Tarjeta key={nombre} className="px-1.5 py-1.5">
                    <b className="block truncate text-[9px] font-semibold text-white">{nombre}</b>
                    <span className="block text-[8.5px] text-white/50">{monto}</span>
                  </Tarjeta>
                ))}
                <span className="rounded-[10px] border border-dashed border-white/10 py-1 text-center text-[8px] text-white/30">+{Number(cantidad) - 2} más</span>
              </div>
            </div>
          ))}
        </div>
        <Tarjeta className="mt-2.5 flex items-center gap-2 px-2 py-1.5">
          <Ficha color={CELESTE} icono="reloj" />
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block text-[10px] font-semibold text-white">Seguimiento automático</b>
            <span className="block text-[8.5px] text-white/50">3 presupuestos sin respuesta: se les escribe mañana 10:00</span>
          </span>
        </Tarjeta>
      </div>
    </Marco>
  );
}

/** Una campaña: el mensaje, a cuántos llega y cuánto va a cobrar Meta. */
export function CrmCampana() {
  return (
    <Marco titulo="Campañas · Nueva difusión">
      <div className="p-3">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-white">Nueva temporada</p>
          <Pastilla color={VERDE}>Plantilla aprobada</Pastilla>
        </div>
        <div className="mt-2 rounded-[12px] rounded-bl-[4px] border border-white/[0.08] bg-white/[0.07] px-2.5 py-2">
          <p className="text-[10px] leading-snug text-white/85">
            Hola <b className="rounded bg-[#4fb4ee]/20 px-1 text-[#a9defa]">nombre</b>, llegó la nueva temporada. Tenés tu lista de precios actualizada y envío
            sin cargo esta semana.
          </p>
          <p className="mt-1.5 flex items-center gap-1 text-[8.5px] text-[#4fb4ee]">
            <Trazo icono="chispa" className="size-2.5" />
            Redactada con IA
          </p>
        </div>
        <Tarjeta className="mt-2 px-2.5 py-1">
          {[
            ['Llega a', '1.240 clientes mayoristas'],
            ['Meta va a cobrar', '$ 128.400'],
          ].map(([rotulo, valor], i) => (
            <p key={rotulo} className={`flex justify-between py-1.5 text-[10px] ${i ? 'border-t border-white/[0.07]' : ''}`}>
              <span className="text-white/55">{rotulo}</span>
              <b className="text-white">{valor}</b>
            </p>
          ))}
        </Tarjeta>
        <p className="mt-2.5 flex justify-between text-[8.5px] text-white/50">
          <span>Consumo de Meta del mes</span>
          <span>
            <b className="text-white">62 %</b> de tu alerta
          </span>
        </p>
        <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[62%] rounded-full" style={{ background: DEGRADADO }} />
        </span>
        <Boton className="mt-2.5 py-2 text-[11px]">Enviar a 1.240 contactos</Boton>
      </div>
    </Marco>
  );
}

/** Del anuncio a la venta: qué anuncio vende, y qué preguntan los clientes. */
export function CrmOrigen() {
  // 2,1 + 1,2 + 0,9 = 4,2 millones.
  const anuncios: [string, ClaveDeTrazo, string, string, string, number][] = [
    [CELESTE, 'megafono', 'Anuncio · Jean recto', '86 conversaciones', '$ 2,1 M', 100],
    [AZUL, 'foto', 'Reel · Nueva temporada', '54 conversaciones', '$ 1,2 M', 57],
    [HIELO, 'ventas', 'Catálogo · Vuelven a mirar', '31 conversaciones', '$ 0,9 M', 43],
  ];
  const preguntas: [string, string, string][] = [
    ['Talles', '38 %', CELESTE],
    ['Envíos', '27 %', AZUL],
    ['Cuotas', '19 %', CORAL],
  ];
  return (
    <Marco titulo="CRM · Del anuncio a la venta">
      <div className="p-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9.5px] text-white/55">Vendido por anuncios, este mes</p>
            <p className="text-[20px] leading-tight font-bold tracking-tight text-white">$ 4,2 M</p>
          </div>
          <Pastilla color={VERDE}>✓ Enviado a Meta</Pastilla>
        </div>
        <ul className="mt-2.5 flex flex-col gap-2">
          {anuncios.map(([color, icono, nombre, charlas, venta, ancho]) => (
            <li key={nombre}>
              <p className="flex items-center gap-2">
                <Ficha color={color} icono={icono} className="size-5" />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[10px] font-semibold text-white">{nombre}</b>
                  <span className="block text-[8.5px] text-white/45">{charlas}</span>
                </span>
                <b className="text-[10.5px] whitespace-nowrap text-white">{venta}</b>
              </p>
              <span className="mt-1 block h-1 overflow-hidden rounded-full bg-white/[0.08]">
                <span className="block h-full rounded-full" style={{ width: `${ancho}%`, background: color }} />
              </span>
            </li>
          ))}
        </ul>
        <Tarjeta className="mt-2.5 p-2">
          <p className="flex items-center gap-1 text-[8.5px] font-semibold text-[#4fb4ee]">
            <Trazo icono="chispa" className="size-2.5" />
            Lo que más te preguntan
          </p>
          <p className="mt-1.5 flex gap-1.5">
            {preguntas.map(([tema, parte, color]) => (
              <span key={tema} className="flex-1 rounded-md bg-black/25 px-1.5 py-1 leading-tight">
                <b className="block text-[10.5px]" style={{ color }}>
                  {parte}
                </b>
                <span className="block text-[8.5px] text-white/55">{tema}</span>
              </span>
            ))}
          </p>
        </Tarjeta>
      </div>
    </Marco>
  );
}
