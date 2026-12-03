import type { CSSProperties } from 'react';
import { metodo } from '@/content/sitio';

/**
 * Cómo trabajamos: el título queda quieto y los cinco pasos se apilan.
 *
 * En pantalla ancha el título se queda fijo a la izquierda mientras, a la
 * derecha, cada paso sube y se encima sobre el anterior como un mazo de
 * cartas (se sigue viendo el borde de las que ya pasaron). Es todo CSS
 * (position: sticky): no hay JavaScript y no se traba al bajar.
 *
 * Las cartas van del azul noche al azul de la marca: cada paso es un poco más
 * luminoso que el anterior. Cuando están las cinco, el mazo se va entero, sin
 * que una tape a otra.
 *
 * Debajo, los tres compromisos que le importan al que está por contratar, en
 * un solo párrafo de letra grande: lo que se promete en blanco y la
 * explicación más tenue. (Antes eran tres tarjetas iguales.)
 */
export function Metodo() {
  return (
    <section id="metodo" className="bg-fondo pt-14 pb-6 lg:pt-20 lg:pb-8">
      <div className="contenedor">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start" data-revelar>
            <p className="rotulo">{metodo.etiqueta}</p>
            <h2 className="titular-1 desliza mt-5 max-w-[12ch]">{metodo.titulo}</h2>
          </div>

          <ol className="mazo" style={{ '--n': metodo.pasos.length } as CSSProperties}>
            {metodo.pasos.map((paso, i) => (
              <li key={paso.nombre} className="mazo-carta" style={{ '--i': i } as CSSProperties}>
                <span className="numero-paso" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none font-semibold tracking-[-0.04em]">
                    {paso.nombre}
                  </h3>
                  <p className="mt-3 max-w-[26rem] text-lectura leading-normal text-texto-2">{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="principios mt-10 lg:mt-14" data-revelar>
          {metodo.principios.map((p) => (
            <span key={p.titulo}>
              <strong>{p.titulo}.</strong> {p.texto}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
