import Link from 'next/link';
import { Conversacion } from '@/components/Conversacion';
import { LogoWhatsApp } from '@/components/Flotantes';
import { contacto } from '@/content/landing';
import { asesor } from '@/content/sitio';
import { agenteActivo } from '@/lib/agente/activo';
import { Icono } from './Icono';

/**
 * El asesor en vivo.
 *
 * La única sección clara de la portada, y la única donde el visitante hace
 * algo además de leer: a la izquierda, la invitación; a la derecha, el chat
 * ya abierto, como una pieza de noche sobre el papel.
 *
 * Si el chat está apagado (sin clave cargada), en su lugar van los dos
 * caminos de siempre: WhatsApp y el formulario. La web no muestra un chat que
 * no puede contestar.
 */
export function Asesor() {
  const encendido = agenteActivo();

  return (
    <section id="asesor" className="clara scroll-mt-20 py-16 lg:py-24">
      {/* En el teléfono el chat va apenas termina la invitación, antes de los
          tres puntos: lo primero es poder escribir. */}
      <div className="contenedor grid gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-x-16 xl:gap-x-24">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end" data-revelar>
          <p className="rotulo">{asesor.etiqueta}</p>
          <h2 className="titular-1 desliza mt-5 max-w-[12ch]">{asesor.titulo}</h2>
          <p className="mt-6 max-w-[33rem] text-lectura leading-relaxed text-texto-2">{asesor.texto}</p>
        </div>

        <div className="order-last lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start" data-revelar>
          <ol className="grid max-w-[40rem] gap-x-8 sm:grid-cols-3">
            {asesor.puntos.map((p, i) => (
              <li key={p.titulo} className="border-t border-texto/15 py-4">
                <span className="rotulo" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 text-base leading-snug font-semibold text-texto">{p.titulo}</p>
                <p className="mt-1.5 text-chico leading-normal text-texto-2">{p.texto}</p>
              </li>
            ))}
          </ol>

          <p className="mt-6 max-w-[33rem] text-chico leading-normal text-texto-3">
            {asesor.nota}{' '}
            <Link href={asesor.notaEnlace.href} className="font-semibold text-marca-2 underline-offset-4 hover:underline">
              {asesor.notaEnlace.etiqueta}
            </Link>
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center" data-revelar>
          {encendido ? (
            <div className="h-[35rem] max-h-[calc(100dvh-6rem)] overflow-hidden rounded-[1.75rem] shadow-[0_40px_90px_-30px_rgba(11,16,32,0.55)] ring-1 ring-tinta/10">
              <Conversacion whatsapp={contacto.whatsappLink} />
            </div>
          ) : (
            <div className="noche rounded-[1.75rem] bg-superficie p-7 text-white shadow-[0_40px_90px_-30px_rgba(11,16,32,0.55)] sm:p-9">
              <h3 className="text-[clamp(1.5rem,2.3vw,2.125rem)] leading-tight font-semibold tracking-[-0.03em]">{asesor.sinChat.titulo}</h3>
              <p className="mt-3 text-base leading-normal text-texto-2">{asesor.sinChat.texto}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {contacto.whatsappLink && (
                  <a
                    href={contacto.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-5 text-[0.9375rem] font-semibold text-[#052e16]"
                  >
                    <LogoWhatsApp className="size-5" />
                    Escribinos por WhatsApp
                  </a>
                )}
                <Link href="/#contacto" className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-[0.9375rem] font-semibold text-white hover:border-white">
                  Pedir una reunión
                  <Icono nombre="flecha" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
