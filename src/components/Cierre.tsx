import { cierre } from '@/content/sitio';
import { FormularioConsulta } from './FormularioConsulta';

/**
 * El cierre: la pregunta enorme y el formulario de contacto.
 *
 * Lo usan la portada y las páginas de cada servicio y cada sistema. Lleva el
 * ancla #contacto, que es a donde apuntan todos los botones del sitio.
 */
export function Cierre() {
  return (
    <section id="contacto" className="bg-fondo py-10 lg:py-16">
      <div className="contenedor">
        {/* Un bloque de azul pleno, redondeado: el mismo material de las
            escenas de más arriba. */}
        <div className="azul degradado-azul grid gap-12 rounded-[2rem] px-6 py-12 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-20">
          <div data-revelar>
            <h2 className="titular-0 desliza">{cierre.titulo}</h2>
            <p className="mt-8 max-w-[28rem] text-lectura leading-relaxed text-texto-2">{cierre.texto}</p>
          </div>
          <div data-revelar>
            <FormularioConsulta />
          </div>
        </div>
      </div>
    </section>
  );
}
