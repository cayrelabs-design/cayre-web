import Link from 'next/link';
import { capacidades } from '@/content/sitio';

/**
 * Las seis capacidades, una por fila.
 *
 * Es una lista y se ve como una lista: sin tarjetas, sin íconos. Cada fila es
 * un enlace a su página. Al pasar por encima se da vuelta (fondo oscuro), que
 * es la forma de decir "esto se abre" sin agregar nada.
 */
export function Capacidades() {
  return (
    <section id="capacidades" className="clara py-20 lg:py-28">
      <div className="contenedor">
        <div className="cabeza-seccion" data-revelar>
          <p className="rotulo">{capacidades.etiqueta}</p>
          <h2 className="titular-2 max-w-[16ch]">{capacidades.titulo}</h2>
        </div>

        <ul className="mt-12 border-b border-texto/15 lg:mt-20">
          {capacidades.lista.map((c, i) => (
            <li key={c.slug} data-revelar>
              <Link
                href={`/capacidades/${c.slug}`}
                className="fila-capacidad -mx-[clamp(1.375rem,4.4vw,4rem)] grid items-center gap-x-8 gap-y-2 border-t border-texto/15 px-[clamp(1.375rem,4.4vw,4rem)] py-6 lg:-mx-6 lg:grid-cols-[17.25rem_20.5rem_1fr_2rem] lg:px-6 lg:py-0 lg:min-h-[5.75rem]"
              >
                <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-titulo-3 font-medium tracking-[-0.035em] text-texto">
                  {c.nombre}
                </span>
                <span className="max-w-[37.5rem] text-base leading-normal text-texto-2 lg:text-[0.9375rem]">
                  {c.resumen}
                </span>
                <span className="hidden text-right text-xl text-texto-3 lg:block" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
