import Link from 'next/link';
import { capacidades, servicios } from '@/content/sitio';
import { Icono } from './Icono';
import { Vitrina, VITRINA_DE_SERVICIO } from './Vitrina';

/**
 * Los servicios: un explorador.
 *
 * A la izquierda, los siete nombres en letra grande, como un menú: cada uno
 * con su línea y una flecha al final, y arriba una pista que dice
 * qué hacer (en una prueba, sin eso no se entendía que se tocaban). A la
 * derecha, una escena
 * de azul pleno con la pantalla de ese servicio (una captura grande, como la
 * de un sistema real, y una chica encima), su titular, lo que incluye y el
 * botón. Al tocar un nombre, la escena cambia y las pantallas entran.
 *
 * Por dentro los nombres son una opción de siete (<input type="radio">) y el
 * cambio lo hace el CSS: anda sin JavaScript y se recorre con las flechas del
 * teclado. En el teléfono los nombres pasan a ser una fila de botones que se
 * desliza con el dedo.
 */

export function Capacidades() {
  const lista = servicios.orden
    .map((slug) => capacidades.lista.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <section id="capacidades" className="explorador bg-fondo pt-8 pb-12 lg:pt-10 lg:pb-16">
      <div className="contenedor" data-revelar>
        <p className="rotulo">{servicios.etiqueta}</p>
        <h2 className="titular-1 desliza mt-5 max-w-[14ch]">{servicios.titulo}</h2>
      </div>

      <div className="contenedor explorador-cuerpo mt-8 lg:mt-10">
        <div data-revelar>
          {/* La pista: dice qué hacer. Sin ella la lista se leía como un
              título, no como algo para tocar. */}
          <p className="explorador-pista" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 4 6.5 16 2.3-6.7L19.5 11 4 4Z" />
              <path d="m13.5 13.5 5.5 5.5" />
            </svg>
            Elegí un servicio y mirá qué incluye
          </p>
          <div className="explorador-lista" role="radiogroup" aria-label="Elegí un servicio y mirá qué incluye">
            {lista.map((c, i) => (
              <label key={c.slug} className="explorador-opcion">
                <input type="radio" name="servicio" value={`s${i}`} defaultChecked={i === 0} className="sr-only" />
                <span className="explorador-num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="explorador-nombre">{c.nombre}</span>
                {/* La flecha está dibujada como una letra más: trazo grueso y
                    puntas rectas, del alto de las minúsculas del nombre. */}
                <span className="explorador-flecha" aria-hidden>
                  <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="butt" strokeLinejoin="miter">
                    <path d="M0 14h35M23 2.5 35.5 14 23 25.5" />
                  </svg>
                </span>
              </label>
            ))}
          </div>
        </div>

        <div data-revelar>
          {lista.map((c, i) => {
            const [grande, chica] = VITRINA_DE_SERVICIO[c.slug] ?? ['dashboards', 'tienda'];
            return (
            <article key={c.slug} className="escena" data-i={`s${i}`}>
              <Vitrina clave={grande} flotante={chica} />
              <div className="escena-ficha">
                <p className="text-chico font-semibold text-marca-2">{servicios.gancho[c.slug]}</p>
                <h3 className="mt-3 max-w-[20ch] text-[clamp(1.625rem,2.7vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
                  {c.titular}
                </h3>
                <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {c.entregables.slice(0, 4).map((e) => (
                    <li key={e} className="flex gap-2.5 text-[0.9375rem] leading-snug text-texto">
                      <span aria-hidden className="mt-[0.2em] text-marca-2">
                        ✓
                      </span>
                      {e}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/#contacto" className="boton boton-primario" data-asunto={c.nombre}>
                    Quiero esto
                    <Icono nombre="flecha" className="size-4" />
                  </Link>
                  <Link href={`/capacidades/${c.slug}`} className="boton boton-secundario">
                    Ver el servicio completo
                  </Link>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
