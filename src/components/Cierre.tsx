import { contacto } from '@/content/landing';
import { PRUEBA } from '@/content/productos';
import { cierre } from '@/content/sitio';
import { FormularioConsulta } from './FormularioConsulta';

/**
 * El cierre: la pregunta enorme y el formulario de contacto.
 *
 * Lo usan la portada y las páginas de cada servicio y cada sistema. Lleva el
 * ancla #contacto, que es a donde apuntan todos los botones del sitio.
 *
 * `asunto` es el servicio de la página donde está: viaja con la consulta para
 * que quien responde sepa por qué escribieron.
 *
 * `prueba` es el nombre de una plataforma. En su página el cierre no pregunta
 * "¿hablamos?": es el formulario para empezar la prueba gratis (ancla #probar,
 * a donde van los botones "Probá gratis 7 días").
 */
export function Cierre({ asunto, prueba }: { asunto?: string; prueba?: string }) {
  const titulo = prueba ? `Probá ${prueba} gratis.` : cierre.titulo;
  const texto = prueba ? PRUEBA.cierre.texto : cierre.texto;
  const pasos = prueba ? PRUEBA.cierre.pasos : cierre.pasos;
  return (
    <section id="contacto" className="bg-fondo py-8 lg:py-12">
      <div className="contenedor">
        {/* Un bloque de azul pleno, redondeado: el mismo material de las
            escenas de más arriba. */}
        <div
          id={prueba ? 'probar' : undefined}
          className="azul degradado-azul grid scroll-mt-24 gap-12 rounded-[2rem] px-6 py-12 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-20"
        >
          <div className="flex flex-col" data-revelar>
            <h2 className={prueba ? 'titular-1 desliza' : 'titular-0 desliza'}>{titulo}</h2>
            <p className="mt-8 max-w-[28rem] text-lectura leading-relaxed text-texto-2">{texto}</p>

            {/* Qué pasa después de enviar: va abajo, a la altura del final
                del formulario, para que la mitad izquierda no quede vacía. */}
            <div className="mt-12 max-w-[30rem] lg:mt-auto lg:pt-16">
              <p className="rotulo">{cierre.pasosTitulo}</p>
              <ol className="mt-4 border-b border-texto/20">
                {pasos.map((paso, i) => (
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
            <FormularioConsulta asunto={asunto} prueba={prueba} />
          </div>
        </div>
      </div>
    </section>
  );
}
