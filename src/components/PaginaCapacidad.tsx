import Link from 'next/link';
import { BotonFijo } from '@/components/BotonFijo';
import { LogoWhatsApp } from '@/components/Flotantes';
import { Cierre } from '@/components/Cierre';
import { Encabezado } from '@/components/Encabezado';
import { Icono } from '@/components/Icono';
import { Pie } from '@/components/Pie';
import { Revelador } from '@/components/Revelador';
import { VitrinaAncha, VITRINA_DE_SERVICIO } from '@/components/Vitrina';
import { contacto, whatsappCon } from '@/content/landing';
import { capacidades, metodo, plataformas, servicios, type Capacidad } from '@/content/sitio';

/**
 * La página de una capacidad (E-commerce, CRM + IA, Marketing digital…).
 *
 * Es a donde lleva cada fila de la lista de la portada, y la página que se le
 * manda a alguien que preguntó por eso en particular. No tiene textos sueltos:
 * todo sale de src/content/sitio.ts.
 *
 * Abre con la misma pantalla que ese servicio tiene en la portada, en grande,
 * y lleva el mismo número (E-commerce es el 01 acá y allá).
 */
export function PaginaCapacidad({ c }: { c: Capacidad }) {
  // El número y el orden son los de la portada, no los de la lista interna.
  const numero = servicios.orden.indexOf(c.slug) + 1;
  const [grande, chica] = VITRINA_DE_SERVICIO[c.slug] ?? ['dashboards', 'tienda'];
  const plataforma = c.plataforma ? plataformas.lista.find((p) => p.slug === c.plataforma) : undefined;
  const otras = servicios.orden
    .filter((slug) => slug !== c.slug)
    .map((slug) => capacidades.lista.find((x) => x.slug === slug))
    .filter((x) => x !== undefined);
  const boton = c.boton ?? 'Hablemos de tu operación';
  const whatsapp = c.whatsapp ? whatsappCon(c.whatsapp) : contacto.whatsappLink;
  const pasos = c.pasos ?? { titulo: metodo.titulo, lista: metodo.pasos };
  // Las preguntas, también en el formato que Google lee para mostrarlas en el buscador.
  const preguntasParaGoogle = c.preguntas && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.preguntas.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
    })),
  };

  return (
    <>
      <Encabezado contactoEnLaPagina />
      <Revelador />
      <main id="contenido">
        {/* ── Presentación ── */}
        <section className="bg-fondo pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="contenedor">
            <nav aria-label="Dónde estás" className="rotulo flex flex-wrap items-center gap-x-2 !text-texto-3">
              <Link href="/#capacidades" className="hover:text-texto">
                Servicios
              </Link>
              <span aria-hidden>/</span>
              <span className="text-texto-2">
                {String(numero).padStart(2, '0')} — {c.nombre}
              </span>
            </nav>

            <h1 className="titular-1 mt-8 max-w-[18ch]">{c.titular}</h1>

            <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
              <p className="max-w-[37.5rem] text-lectura leading-relaxed text-texto-2">{c.texto}</p>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end lg:self-end">
                <a href="#contacto" className="boton boton-primario" data-boton-principal>
                  {boton}
                  <Icono nombre="flecha" className="size-4" />
                </a>
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="boton boton-secundario">
                    <LogoWhatsApp className="size-[1.125rem]" />
                    Escribinos por WhatsApp
                  </a>
                )}
              </div>
            </div>

            <div className="mt-12 lg:mt-16">
              <VitrinaAncha clave={grande} flotante={chica} />
            </div>
          </div>
        </section>

        {/* ── Qué entregamos ── */}
        <section className="clara py-20 lg:py-28">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">Qué entregamos</p>
              <h2 className="titular-2 max-w-[16ch]">{c.nombre}, en concreto.</h2>
            </div>

            <ol className="mt-12 border-b border-texto/15 lg:mt-16 lg:ml-[20.75rem]">
              {c.entregables.map((entregable, i) => (
                <li
                  key={entregable}
                  data-revelar
                  className="grid grid-cols-[2.75rem_1fr] items-baseline gap-x-4 border-t border-texto/15 py-5"
                >
                  <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[1.375rem] leading-snug font-medium tracking-[-0.025em] text-texto lg:text-titulo-3">
                    {entregable}
                  </span>
                </li>
              ))}
            </ol>

            {plataforma && (
              <div className="mt-12 lg:ml-[20.75rem]" data-revelar>
                <Link
                  href={`/sistemas/${plataforma.slug}`}
                  className="group flex w-full flex-col items-start gap-2 border border-texto/15 p-7 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span>
                    <span className="rotulo block">Se apoya en una plataforma propia</span>
                    <span className="mt-2 block font-display text-[1.75rem] font-medium tracking-[-0.035em] text-texto">
                      {plataforma.nombre}
                    </span>
                  </span>
                  <span className="border-b-[1.5px] border-texto pb-0.5 text-chico font-semibold text-texto transition-colors duration-300 group-hover:border-marca-2 group-hover:text-marca-2">
                    Conocer {plataforma.nombre} →
                  </span>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ── Funcionando hoy: trabajos reales, con el enlace para abrirlos ── */}
        {c.enProduccion && (
          <section className="bg-fondo pt-20 lg:pt-28">
            <div className="contenedor">
              <div className="cabeza-seccion" data-revelar>
                <p className="rotulo">Funcionando hoy</p>
                <h2 className="titular-2 max-w-[18ch]">{c.enProduccion.titulo}</h2>
              </div>
              {c.enProduccion.lista.map((t) => (
                <article key={t.url} className="trabajo-real mt-12 lg:mt-16" data-revelar>
                  <a href={t.url} target="_blank" rel="noopener" className="trabajo-real-captura pantalla" aria-label={`Abrir la tienda de ${t.cliente}`}>
                    <span className="pantalla-barra">
                      <i />
                      <i />
                      <i />
                      <span className="pantalla-url">{t.direccion}</span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element -- captura ya optimizada */}
                    <img src={t.foto} alt={`La tienda online de ${t.cliente}`} width={1280} height={800} loading="lazy" decoding="async" />
                  </a>
                  <div>
                    <p className="rotulo !text-texto-3">{t.rubro}</p>
                    <h3 className="mt-3 font-display text-[2rem] leading-none font-medium tracking-[-0.04em] text-texto lg:text-[2.5rem]">
                      {t.cliente}
                    </h3>
                    <ul className="mt-6 border-b border-texto/15">
                      {t.rasgos.map((rasgo) => (
                        <li key={rasgo} className="border-t border-texto/15 py-3.5 text-base leading-snug text-texto-2">
                          {rasgo}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener"
                      className="mt-7 inline-block border-b-[1.5px] border-texto pb-0.5 text-chico font-semibold text-texto transition-colors duration-300 hover:border-marca-2 hover:text-marca-2"
                    >
                      Abrir {t.direccion} ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ── Cómo trabajamos ── */}
        <section className="bg-fondo py-20 lg:py-28">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">Cómo trabajamos</p>
              <h2 className="titular-2 max-w-[24ch]">{pasos.titulo}</h2>
            </div>
            <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
              {pasos.lista.map((paso, i) => (
                <li key={paso.nombre} data-revelar className="relative border-t border-texto/20 pt-6 pr-7">
                  <span className="absolute -top-[5px] left-0 size-[9px] bg-marca-2" aria-hidden />
                  <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-titulo-3">{paso.nombre}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-texto-2">{paso.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Preguntas frecuentes ── */}
        {c.preguntas && (
          <section className="clara pt-20 lg:pt-28">
            <div className="contenedor">
              <div className="cabeza-seccion" data-revelar>
                <p className="rotulo">Preguntas frecuentes</p>
                <h2 className="titular-2 max-w-[18ch]">Lo que nos preguntan antes de empezar.</h2>
              </div>
              <div className="mt-12 border-b border-texto/15 lg:mt-16 lg:ml-[20.75rem]" data-revelar>
                {c.preguntas.map((p) => (
                  <details key={p.pregunta} className="pregunta">
                    <summary>
                      <span>{p.pregunta}</span>
                      <span className="pregunta-signo" aria-hidden />
                    </summary>
                    <p>{p.respuesta}</p>
                  </details>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:ml-[20.75rem]" data-revelar>
                <a href="#contacto" className="boton boton-primario">
                  {boton}
                  <Icono nombre="flecha" className="size-4" />
                </a>
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="boton boton-secundario">
                    <LogoWhatsApp className="size-[1.125rem]" />
                    Tengo otra pregunta
                  </a>
                )}
              </div>
            </div>
            {preguntasParaGoogle && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(preguntasParaGoogle).replace(/</g, '\\u003c') }}
              />
            )}
          </section>
        )}

        {/* ── Las otras capacidades ── */}
        <section className="clara py-16 lg:py-20">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">También hacemos</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-display text-titulo-3 font-medium tracking-[-0.03em]">
                {otras.map((o, i) => (
                  <li key={o.slug} className="flex gap-3">
                    <Link href={`/capacidades/${o.slug}`} className="text-texto transition-colors duration-300 hover:text-marca-2">
                      {o.nombre}
                    </Link>
                    {i < otras.length - 1 && (
                      <span className="font-normal text-texto-3/60" aria-hidden>
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Cierre asunto={c.nombre} />
      </main>
      <BotonFijo texto={boton} />
      <Pie />
    </>
  );
}
