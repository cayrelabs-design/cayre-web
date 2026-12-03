import Link from 'next/link';
import { capacidades, servicios } from '@/content/sitio';
import { Icono } from './Icono';
import { type ClaveDePantalla, RacimoDePantallas } from './MuroDeSoluciones';

/**
 * Los servicios: un explorador.
 *
 * A la izquierda, los seis nombres en letra enorme. A la derecha, una escena
 * de azul pleno con las pantallas de ese servicio en perspectiva (el mismo
 * material del muro de la portada), su titular, lo que incluye y el botón.
 * Al tocar un nombre, la escena cambia y las pantallas entran de a una.
 *
 * Por dentro los nombres son una opción de seis (<input type="radio">) y el
 * cambio lo hace el CSS: anda sin JavaScript y se recorre con las flechas del
 * teclado. En el teléfono los nombres pasan a ser una fila de botones que se
 * desliza con el dedo.
 */

// Qué pantallas arman la escena de cada servicio.
const PANTALLAS: Record<string, ClaveDePantalla[]> = {
  'e-commerce': ['tienda', 'mayorista', 'caja'],
  'sistemas-de-gestion': ['deposito', 'caja', 'tablero'],
  'crm-ia': ['chat', 'tablero', 'campana'],
  'marketing-digital': ['campana', 'tienda', 'chat'],
  'visibilidad-en-tiempo-real': ['tablero', 'seguimiento', 'deposito'],
  'estudio-de-la-operacion': ['automatizacion', 'tablero', 'seguimiento'],
};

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
        <div className="explorador-lista" role="radiogroup" aria-label="Elegí un servicio" data-revelar>
          {lista.map((c, i) => (
            <label key={c.slug} className="explorador-opcion">
              <input type="radio" name="servicio" value={`s${i}`} defaultChecked={i === 0} className="sr-only" />
              <span className="explorador-num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="explorador-nombre">{c.nombre}</span>
            </label>
          ))}
        </div>

        <div data-revelar>
          {lista.map((c, i) => (
            <article key={c.slug} className="escena" data-i={`s${i}`}>
              <RacimoDePantallas claves={PANTALLAS[c.slug] ?? ['tablero', 'tienda', 'chat']} />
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
                  <Link href="/#contacto" className="boton boton-primario">
                    Quiero esto
                    <Icono nombre="flecha" className="size-4" />
                  </Link>
                  <Link href={`/capacidades/${c.slug}`} className="boton boton-secundario">
                    Ver el servicio completo
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
