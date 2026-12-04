import Link from 'next/link';
import { Cierre } from '@/components/Cierre';
import { Encabezado } from '@/components/Encabezado';
import { Icono } from '@/components/Icono';
import { Pie } from '@/components/Pie';
import { Revelador } from '@/components/Revelador';
import { VitrinaAncha, VITRINA_DE_PLATAFORMA } from '@/components/Vitrina';
import { SISTEMAS, type Producto } from '@/content/productos';

/**
 * La página de una plataforma propia (Valtus360, ValtusCRM, ValtusPOS).
 *
 * Muestra el sistema entero: qué es, cómo se usa, qué hace y las preguntas de
 * siempre. Todo sale de src/content/productos.ts, donde está la regla de qué
 * se puede decir de cada uno.
 *
 * Sigue el mismo molde que las páginas de capacidades: presentación oscura,
 * contenido claro, cierre oscuro.
 */
export function PaginaSistema({ p }: { p: Producto }) {
  const otros = SISTEMAS.filter((s) => s.slug !== p.slug);
  const [grande, chica] = VITRINA_DE_PLATAFORMA[p.slug] ?? ['gestion', 'tablero'];
  // Las preguntas, también en el formato que Google lee para mostrarlas en el buscador.
  const preguntasParaGoogle = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.preguntas.map((q) => ({
      '@type': 'Question',
      name: q.p,
      acceptedAnswer: { '@type': 'Answer', text: q.r },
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
              <Link href="/#plataformas" className="hover:text-texto">
                Plataformas
              </Link>
              <span aria-hidden>/</span>
              <span className="text-texto-2">{p.nombre}</span>
            </nav>

            <p className="rotulo mt-10">
              {p.nombre} · {p.rubro}
            </p>
            <h1 className="titular-1 mt-5 max-w-[17ch]">{p.titular}</h1>

            <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
              <div>
                <p className="max-w-[37.5rem] text-lectura leading-relaxed text-texto-2">{p.bajada}</p>
                <p className="mt-4 text-chico text-texto-3">{p.quien}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#contacto" className="boton boton-primario">
                    Quiero verlo funcionando
                    <Icono nombre="flecha" className="size-4" />
                  </a>
                  <a href="#funciones" className="boton boton-secundario">
                    Ver qué hace
                  </a>
                </div>
              </div>

              <div className="border-t border-texto/20 pt-6">
                <p className="rotulo !text-texto-3">Qué incluye</p>
                <ul className="mt-4 flex flex-col">
                  {p.incluye.map((item) => (
                    <li key={item} className="border-b border-texto/10 py-3 text-base text-texto">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* La misma pantalla que la plataforma tiene en la portada, en grande. */}
            <div className="mt-12 lg:mt-16">
              <VitrinaAncha clave={grande} flotante={chica} />
            </div>
          </div>
        </section>

        {/* ── Cómo se usa ── */}
        {p.recorrido && (
          <section className="clara py-20 lg:py-28">
            <div className="contenedor">
              <div className="cabeza-seccion" data-revelar>
                <p className="rotulo">Cómo se usa</p>
                <h2 className="titular-2">El recorrido, en cuatro pasos.</h2>
              </div>
              <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
                {p.recorrido.map((paso, i) => (
                  <li key={paso.titulo} data-revelar className="relative border-t border-texto/20 pt-6 pr-7">
                    <span className="absolute -top-[5px] left-0 size-[9px] bg-marca-2" aria-hidden />
                    <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-4 text-titulo-3">{paso.titulo}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-texto-2">{paso.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ── Funciones ── */}
        <section id="funciones" className="clara border-t border-texto/10 py-20 lg:py-28">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">Funciones</p>
              <h2 className="titular-2">Lo que hace {p.nombre}.</h2>
            </div>
            <ol className="mt-12 grid gap-x-10 border-b border-texto/15 md:grid-cols-2 lg:mt-16 lg:ml-[20.75rem]">
              {p.funciones.map((f, i) => (
                <li
                  key={f}
                  data-revelar
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 border-t border-texto/15 py-4"
                >
                  <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base leading-snug font-medium text-texto">{f}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Preguntas ── */}
        <section className="bg-fondo py-20 lg:py-28">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">Preguntas frecuentes</p>
              <h2 className="titular-2">Lo que nos preguntan siempre.</h2>
            </div>
            {/* Cada pregunta se abre y se cierra sin JavaScript: es un
                <details> del navegador. La primera viene abierta. */}
            <div className="mt-12 border-b border-texto/15 lg:mt-16 lg:ml-[20.75rem]">
              {p.preguntas.map((q, i) => (
                <details key={q.p} open={i === 0} data-revelar className="group border-t border-texto/15 py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-[1.375rem] leading-snug font-medium tracking-[-0.025em] text-texto [&::-webkit-details-marker]:hidden">
                    <span>{q.p}</span>
                    <span aria-hidden className="mt-1 flex-none font-mono text-lg leading-none text-marca-2 transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[40rem] text-base leading-relaxed text-texto-2">{q.r}</p>
                </details>
              ))}
            </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(preguntasParaGoogle).replace(/</g, '\\u003c') }}
          />
        </section>

        {/* ── Las otras plataformas ── */}
        <section className="clara py-16 lg:py-20">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">Otras plataformas</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-display text-titulo-3 font-medium tracking-[-0.03em]">
                {otros.map((o, i) => (
                  <li key={o.slug} className="flex gap-3">
                    <Link href={`/sistemas/${o.slug}`} className="text-texto transition-colors duration-300 hover:text-marca-2">
                      {o.nombre}
                    </Link>
                    {i < otros.length - 1 && (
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

        <Cierre asunto={p.nombre} />
      </main>
      <Pie />
    </>
  );
}
