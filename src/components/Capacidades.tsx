import Link from 'next/link';
import { capacidades, servicios } from '@/content/sitio';

/**
 * Los servicios: seis renglones enormes.
 *
 * Es la sección que tiene que dejar claro todo lo que hace Valtus. Cada
 * renglón es un servicio con su frase de venta y lleva a su página. Al pasar
 * el cursor, el renglón entero se pinta de azul.
 */
export function Capacidades() {
  const lista = servicios.orden
    .map((slug) => capacidades.lista.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <section id="capacidades" className="bg-fondo pt-20 pb-10 lg:pt-32 lg:pb-16">
      <div className="contenedor" data-revelar>
        <p className="rotulo">{servicios.etiqueta}</p>
        <h2 className="titular-2 mt-5 max-w-[20ch]">{servicios.titulo}</h2>
      </div>

      <ul className="mt-12 border-b border-texto/12 lg:mt-20">
        {lista.map((c, i) => (
          <li key={c.slug} data-revelar>
            <Link href={`/capacidades/${c.slug}`} className="renglon-servicio group">
              <span className="contenedor grid items-baseline gap-x-8 gap-y-2 lg:grid-cols-[3.5rem_1fr_22rem_2.5rem]">
                <span className="hidden text-chico font-semibold text-texto-3 transition-colors duration-300 group-hover:text-white/70 lg:block">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="renglon-servicio-nombre">{c.nombre}</span>
                <span className="max-w-[26rem] text-base leading-snug text-texto-2 transition-colors duration-300 group-hover:text-white lg:text-[1.0625rem]">
                  {servicios.gancho[c.slug]}
                </span>
                <span
                  aria-hidden
                  className="hidden justify-self-end text-3xl text-texto-3 transition-all duration-500 group-hover:translate-x-1 group-hover:text-white lg:block"
                >
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
