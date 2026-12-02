import { metodo } from '@/content/sitio';

/**
 * Cómo trabajamos: cinco pasos con el número enorme.
 *
 * Va en claro para cortar entre dos secciones oscuras. Debajo, los tres
 * compromisos que le importan al que está por contratar.
 */
export function Metodo() {
  return (
    <section id="metodo" className="clara py-20 lg:py-32">
      <div className="contenedor">
        <div data-revelar>
          <p className="rotulo">{metodo.etiqueta}</p>
          <h2 className="titular-2 mt-5 max-w-[18ch]">{metodo.titulo}</h2>
        </div>

        <ol className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5">
          {metodo.pasos.map((paso, i) => (
            <li key={paso.nombre} data-revelar style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="numero-paso" aria-hidden>
                {i + 1}
              </span>
              <h3 className="mt-5 border-t-2 border-texto pt-4 text-[1.625rem] font-semibold tracking-[-0.035em]">
                {paso.nombre}
              </h3>
              <p className="mt-2.5 text-base leading-normal text-texto-2">{paso.texto}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-24">
          {metodo.principios.map((p) => (
            <li key={p.titulo} data-revelar className="rounded-3xl bg-texto/[0.055] p-7 lg:p-8">
              <p className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.03em] text-texto">
                {p.titulo}
              </p>
              <p className="mt-2.5 text-base leading-normal text-texto-2">{p.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
