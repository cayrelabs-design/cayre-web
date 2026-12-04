import { contacto } from '@/content/landing';
import { cierre } from '@/content/sitio';
import { FormularioConsulta } from './FormularioConsulta';

/**
 * El cierre: la pregunta enorme y el formulario de contacto.
 *
 * Lo usan la portada y las páginas de cada servicio y cada sistema. Lleva el
 * ancla #contacto, que es a donde apuntan todos los botones del sitio.
 *
 * `asunto` es el servicio o la plataforma de la página donde está: viaja con
 * la consulta para que quien responde sepa por qué escribieron.
 */
export function Cierre({ asunto }: { asunto?: string }) {
  return (
    <section id="contacto" className="bg-fondo py-8 lg:py-12">
      <div className="contenedor">
        {/* Un bloque de azul pleno, redondeado: el mismo material de las
            escenas de más arriba. */}
        <div className="azul degradado-azul grid gap-12 rounded-[2rem] px-6 py-12 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-20">
          <div className="flex flex-col" data-revelar>
            <h2 className="titular-0 desliza">{cierre.titulo}</h2>
            <p className="mt-8 max-w-[28rem] text-lectura leading-relaxed text-texto-2">{cierre.texto}</p>

            {/* Qué pasa después de enviar: va abajo, a la altura del final
                del formulario, para que la mitad izquierda no quede vacía. */}
            <div className="mt-12 max-w-[30rem] lg:mt-auto lg:pt-16">
              <p className="rotulo">{cierre.pasosTitulo}</p>
              <ol className="mt-4 border-b border-texto/20">
                {cierre.pasos.map((paso, i) => (
                  <li key={paso} className="grid grid-cols-[2.25rem_1fr] items-baseline border-t border-texto/20 py-3.5">
                    <span className="font-mono text-xs text-texto-3" aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base leading-snug text-texto">{paso}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-base text-texto-2">
                ¿Preferís escribirnos?{' '}
                <a
                  href={`mailto:${contacto.email}`}
                  className="border-b border-texto/40 pb-0.5 font-semibold text-texto transition-colors hover:border-texto"
                >
                  {contacto.email}
                </a>
                {contacto.whatsappLink && (
                  <>
                    {' · '}
                    <a
                      href={contacto.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-texto/40 pb-0.5 font-semibold text-texto transition-colors hover:border-texto"
                    >
                      WhatsApp
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
          <div data-revelar>
            <FormularioConsulta asunto={asunto} />
          </div>
        </div>
      </div>
    </section>
  );
}
