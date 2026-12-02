import Link from 'next/link';
import { plataformas } from '@/content/sitio';

/**
 * Las plataformas propias y los rubros.
 *
 * Los tres sistemas (Valtus360, ValtusCRM, ValtusPOS) son el argumento de por
 * qué Valtus llega antes: ya tiene la base construida. Cada uno conserva su
 * página. Debajo, la cinta con los rubros en los que trabaja.
 */
export function Plataformas() {
  return (
    <section id="plataformas" className="bg-fondo pt-20 lg:pt-32">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20" data-revelar>
          <div>
            <p className="rotulo">{plataformas.etiqueta}</p>
            <h2 className="titular-1 mt-5">{plataformas.titulo}</h2>
          </div>
          <p className="max-w-[30rem] text-lectura leading-relaxed text-texto-2 lg:pb-3">{plataformas.texto}</p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-20">
          {plataformas.lista.map((p, i) => (
            <li key={p.slug} data-revelar style={{ transitionDelay: `${i * 80}ms` }}>
              <Link href={`/sistemas/${p.slug}`} className="tarjeta-plataforma group">
                <span className="text-chico font-semibold text-marca-2 transition-colors duration-300 group-hover:text-white">
                  {p.rubro}
                </span>
                <span className="mt-auto pt-16 font-display text-[clamp(2.25rem,3.4vw,3.25rem)] leading-none font-semibold tracking-[-0.045em] text-texto">
                  {p.nombre}
                </span>
                <span className="mt-4 text-base leading-normal text-texto-2 transition-colors duration-300 group-hover:text-white/90">
                  {p.texto}
                </span>
                <span className="mt-7 inline-flex items-center gap-2 text-chico font-semibold text-texto">
                  Conocer {p.nombre}
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1.5">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Los rubros, pasando. Quien lee la página por voz los recibe como
          una lista común. */}
      <div className="cinta cinta-contorno mt-20 border-y border-texto/12 py-6 lg:mt-28 lg:py-9">
        <p className="sr-only">Rubros: {plataformas.industrias.join(', ')}.</p>
        <div className="cinta-pista" aria-hidden style={{ animationDirection: 'reverse' }}>
          {[0, 1].map((copia) => (
            <ul key={copia} className="cinta-tanda">
              {plataformas.industrias.map((industria) => (
                <li key={industria}>{industria}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
