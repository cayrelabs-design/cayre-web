import Link from 'next/link';
import { plataformas } from '@/content/sitio';

/**
 * Las plataformas propias y las industrias.
 *
 * Los tres sistemas (Valtus360, ValtusCRM, ValtusPOS) ya no son el centro del
 * sitio: son la prueba de que Valtus sabe construir, y la base sobre la que se
 * arma cada proyecto. Cada uno conserva su página.
 */
export function Plataformas() {
  return (
    <section id="plataformas" className="clara py-20 lg:py-28">
      <div className="contenedor">
        <div className="cabeza-seccion" data-revelar>
          <p className="rotulo">{plataformas.etiqueta}</p>
          <div>
            <h2 className="titular-2">{plataformas.titulo}</h2>
            <p className="mt-6 max-w-[40rem] text-lectura leading-relaxed text-texto-2">{plataformas.texto}</p>
          </div>
        </div>

        <ul className="mt-12 grid border border-texto/15 md:grid-cols-3 lg:mt-16 lg:ml-[20.75rem]">
          {plataformas.lista.map((p) => (
            <li key={p.slug} data-revelar className="border-b border-texto/15 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0">
              <Link href={`/sistemas/${p.slug}`} className="group flex h-full w-full flex-col items-start p-7">
                <span className="rotulo">{p.rubro}</span>
                <span className="mt-5 font-display text-[2rem] font-medium tracking-[-0.04em] text-texto">
                  {p.nombre}
                </span>
                <span className="mt-2.5 text-[0.9375rem] leading-normal text-texto-2">{p.texto}</span>
                <span className="mt-6 border-b-[1.5px] border-texto pb-0.5 text-chico font-semibold text-texto transition-colors duration-300 group-hover:border-marca-2 group-hover:text-marca-2">
                  Conocer {p.nombre} →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="cabeza-seccion mt-16 border-t border-texto/15 pt-7 lg:mt-20" data-revelar>
          <p className="rotulo">{plataformas.industriasTitulo}</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-display text-titulo-3 font-medium tracking-[-0.03em] text-texto">
            {plataformas.industrias.map((industria, i) => (
              <li key={industria} className="flex gap-3">
                {industria}
                {i < plataformas.industrias.length - 1 && (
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
  );
}
