import { metodo } from '@/content/sitio';

/**
 * El método: cinco pasos en una línea, y tres principios debajo.
 *
 * Es la sección que dice "consultora": primero se estudia, después se
 * construye. Va en oscuro para cortar entre dos secciones claras.
 */
export function Metodo() {
  return (
    <section id="metodo" className="bg-fondo py-20 lg:py-28">
      <div className="contenedor">
        <div className="cabeza-seccion" data-revelar>
          <p className="rotulo">{metodo.etiqueta}</p>
          <h2 className="titular-2 max-w-[24ch]">{metodo.titulo}</h2>
        </div>

        <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5">
          {metodo.pasos.map((paso, i) => (
            <li key={paso.nombre} data-revelar className="relative border-t border-texto/20 pt-6 pr-7">
              {/* El cuadradito azul marca el paso sobre la línea. */}
              <span className="absolute -top-[5px] left-0 size-[9px] bg-marca-2" aria-hidden />
              <span className="rotulo">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-titulo-3">{paso.nombre}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-texto-2">{paso.texto}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-16 grid gap-x-10 gap-y-8 md:grid-cols-3 lg:mt-24 lg:pl-[20.75rem]">
          {metodo.principios.map((p) => (
            <li key={p.titulo} data-revelar>
              <p className="font-semibold text-texto">{p.titulo}</p>
              <p className="mt-1.5 text-[0.9375rem] leading-normal text-texto-2">{p.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
