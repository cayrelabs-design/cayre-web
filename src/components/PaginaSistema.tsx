import Link from 'next/link';
import { Cierre } from '@/components/Cierre';
import { Encabezado } from '@/components/Encabezado';
import { Icono } from '@/components/Icono';
import { Pie } from '@/components/Pie';
import { Recorrido, type Tramo } from '@/components/Recorrido';
import { Revelador } from '@/components/Revelador';
import { VitrinaAncha, VITRINA_DE_PLATAFORMA } from '@/components/Vitrina';
import { PRECIOS_CONFIRMADOS, PRUEBA, SISTEMAS, type Producto } from '@/content/productos';
import { capacidadPorSlug } from '@/content/sitio';

/**
 * La página de una plataforma (Valtus360, ValtusCRM, ValtusPOS, Valpaq).
 *
 * Una plataforma la usa el cliente por su cuenta: se registra, la prueba 7
 * días gratis, tiene una videollamada de inducción y el día 8 empieza la
 * suscripción mensual (Leo, 7/12/2026). La página está armada para eso:
 *
 *   Presentación   qué es, "Probá gratis 7 días" y la pantalla grande
 *   Cómo empezás   los cuatro pasos de la prueba
 *   Recorrido      la plataforma, pantalla por pantalla
 *   Funciones      la lista completa
 *   Planes         los precios (solo si Leo los confirmó: PRECIOS_CONFIRMADOS)
 *   Preguntas      las de la plataforma y las de la prueba
 *   Cierre         el formulario para empezar la prueba
 *
 * Todo sale de src/content/productos.ts, donde está la regla de qué se puede
 * decir de cada una.
 */

/** Los tramos del recorrido guiado: propios, o elegidos del servicio que se apoya en la plataforma. */
function tramosDe(p: Producto): Tramo[] {
  const g = p.guiado;
  if (!g) return [];
  if ('lista' in g) return g.lista;
  const delServicio = capacidadPorSlug(g.de)?.recorrido?.lista ?? [];
  return g.pantallas.flatMap((clave) => delServicio.filter((t) => t.pantalla === clave));
}

const pesos = (n: number) => `$ ${n.toLocaleString('es-AR')}`;

export function PaginaSistema({ p }: { p: Producto }) {
  const otros = SISTEMAS.filter((s) => s.slug !== p.slug);
  const [grande, chica] = VITRINA_DE_PLATAFORMA[p.slug] ?? ['gestion', 'tablero'];
  const tramos = tramosDe(p);
  const servicio = p.servicio ? capacidadPorSlug(p.servicio) : undefined;
  // "Probá gratis" va al registro de la plataforma si ya existe; si no, al
  // formulario del final de esta página.
  const probar = p.registro ?? '#probar';
  // Los planes no salen publicados hasta que el dueño confirme los precios.
  const enLaComputadora = process.env.NODE_ENV !== 'production';
  const planes = p.planes && (PRECIOS_CONFIRMADOS || enLaComputadora) ? p.planes : null;
  const preguntas = [...p.preguntas, ...PRUEBA.preguntas];
  // Las preguntas, también en el formato que Google lee para mostrarlas en el buscador.
  const preguntasParaGoogle = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntas.map((q) => ({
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
                  <a href={probar} className="boton boton-primario">
                    {PRUEBA.boton}
                    <Icono nombre="flecha" className="size-4" />
                  </a>
                  {p.demo ? (
                    <a href={p.demo} className="boton boton-secundario">
                      Entrá a la demostración
                    </a>
                  ) : (
                    tramos.length > 0 && (
                      <a href="#recorrido" className="boton boton-secundario">
                        Recorré la plataforma
                      </a>
                    )
                  )}
                </div>
                <p className="mt-5 text-chico font-semibold text-marca-2">{PRUEBA.linea}</p>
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

        {/* ── Cómo empezás ── */}
        <section className="clara py-20 lg:py-28">
          <div className="contenedor">
            <div className="cabeza-seccion" data-revelar>
              <p className="rotulo">Cómo empezás</p>
              <h2 className="titular-2">Te registrás hoy. Pagás recién el día 8.</h2>
            </div>
            <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
              {PRUEBA.pasos.map((paso, i) => (
                <li key={paso.titulo} data-revelar className="relative border-t border-texto/20 pt-6 pr-7">
                  <span className="absolute -top-[5px] left-0 size-[9px] bg-marca-2" aria-hidden />
                  <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-titulo-3">{paso.titulo}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-texto-2">{paso.texto}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 lg:mt-16" data-revelar>
              <a href={probar} className="boton boton-primario">
                {PRUEBA.boton}
                <Icono nombre="flecha" className="size-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ── El recorrido guiado ── */}
        {tramos.length > 0 && p.guiado && (
          <section id="recorrido" className="scroll-mt-20 bg-fondo pt-20 pb-10 lg:pt-28 lg:pb-16">
            <div className="contenedor">
              <div className="cabeza-seccion" data-revelar>
                <p className="rotulo">Recorrido guiado</p>
                <h2 className="titular-2 desliza max-w-[18ch]">{p.guiado.titulo}</h2>
              </div>
              <div className="mt-10 lg:mt-4">
                <Recorrido lista={tramos} />
              </div>
            </div>
          </section>
        )}

        {/* ── Funciones ── */}
        <section id="funciones" className="clara py-20 lg:py-28">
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

        {/* ── Planes ── */}
        {planes && (
          <section id="planes" className="clara scroll-mt-20 border-t border-texto/10 py-20 lg:py-28">
            <div className="contenedor">
              <div className="cabeza-seccion" data-revelar>
                <p className="rotulo">Planes y precios</p>
                <h2 className="titular-2">Elegí tu plan después de probarla.</h2>
              </div>

              {/* Solo en la computadora: en el sitio publicado esta sección
                  entera no existe mientras los precios no estén confirmados. */}
              {!PRECIOS_CONFIRMADOS && (
                <p className="mt-8 rounded-xl border border-dashed border-error/60 px-4 py-3 text-chico font-semibold text-error lg:ml-[20.75rem]">
                  Propuesta de precios sin confirmar. Esta sección se ve solo en esta computadora: no sale publicada
                  hasta que Leo confirme los números (src/content/productos.ts).
                </p>
              )}

              <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
                {planes.map((plan) => (
                  <li
                    key={plan.nombre}
                    data-revelar
                    className={`flex flex-col rounded-[1.5rem] p-7 ${
                      plan.destacado ? 'noche bg-superficie text-white shadow-[0_30px_70px_-30px_rgba(11,16,32,0.6)]' : 'border border-texto/15'
                    }`}
                  >
                    <p className="rotulo">{plan.nombre}</p>
                    <p className="mt-2 text-[0.9375rem] leading-snug text-texto-2">{plan.para}</p>
                    <p className="mt-7 flex items-baseline gap-2">
                      <span className="font-display text-[2.75rem] leading-none font-semibold tracking-[-0.045em] text-texto">
                        {pesos(plan.precio)}
                      </span>
                      <span className="text-chico text-texto-3">por mes</span>
                    </p>
                    <p className="mt-5 border-t border-texto/15 pt-4 text-base font-medium text-texto">{plan.limite}</p>
                    <a href={probar} className={`boton mt-7 self-start ${plan.destacado ? 'boton-primario' : 'boton-secundario'}`}>
                      {PRUEBA.boton}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-chico text-texto-3" data-revelar>
                Los tres planes empiezan con 7 días gratis y la videollamada de inducción.
              </p>
            </div>
          </section>
        )}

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
              {preguntas.map((q, i) => (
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

            {/* Quien prefiere no hacerlo solo: el servicio donde la armamos nosotros. */}
            {servicio && (
              <Link href={`/capacidades/${servicio.slug}`} className="recorrido-plataforma group" data-revelar>
                <span>
                  <span className="rotulo block">¿Preferís que la armemos nosotros?</span>
                  <span className="mt-2 block font-display text-[1.75rem] font-medium tracking-[-0.035em] text-texto">
                    {servicio.nombre}
                  </span>
                </span>
                <span className="border-b-[1.5px] border-texto pb-0.5 text-chico font-semibold text-texto transition-colors duration-300 group-hover:border-marca-2 group-hover:text-marca-2">
                  Ver el servicio →
                </span>
              </Link>
            )}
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

        <Cierre prueba={p.nombre} />
      </main>
      <Pie />
    </>
  );
}
