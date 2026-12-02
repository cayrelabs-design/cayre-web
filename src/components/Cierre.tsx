import { clientes } from '@/content/landing';
import { cierre } from '@/content/sitio';
import { logoPublicado } from '@/lib/logos';
import { aSlug } from '@/lib/slug';
import { FormularioConsulta } from './FormularioConsulta';
import { Marca } from './Marca';

/**
 * El cierre: quiénes trabajan con Valtus y el formulario de contacto.
 *
 * Lo usan la portada y las páginas de cada capacidad y cada sistema. Lleva el
 * ancla #contacto, que es a donde apuntan todos los botones del sitio.
 *
 * La lista de empresas es la autorizada (src/content/landing.ts). No se suma
 * ninguna sin permiso.
 */
export function Cierre() {
  return (
    <section id="contacto" className="bg-fondo pt-14 pb-20 lg:pt-16 lg:pb-28">
      <div className="contenedor">
        <div className="cabeza-seccion items-center border-b border-texto/15 pb-9" data-revelar>
          <p className="rotulo !text-texto-3 lg:!pt-0">{cierre.clientesTitulo}</p>
          {/* En pantalla ancha los logos se reparten el ancho; en el teléfono
              van de a tres por fila. */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-6 sm:flex-nowrap sm:justify-between">
            {clientes.map((cliente) => (
              <li key={cliente} className="flex basis-[calc(33.333%-1rem)] items-center justify-center sm:basis-auto">
                <Marca
                  nombre={cliente}
                  logo={logoPublicado('clientes', aSlug(cliente))}
                  alto={26}
                  tenue
                  className="font-display text-[1.375rem] font-semibold tracking-tight text-texto-2"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div data-revelar>
            <h2 className="titular-1 max-w-[11ch]">{cierre.titulo}</h2>
            <p className="mt-8 max-w-[30rem] text-lectura leading-relaxed text-texto-2">{cierre.texto}</p>
          </div>
          <div data-revelar>
            <FormularioConsulta />
          </div>
        </div>
      </div>
    </section>
  );
}
