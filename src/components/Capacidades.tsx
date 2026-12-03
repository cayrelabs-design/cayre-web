import Link from 'next/link';
import { capacidades, servicios } from '@/content/sitio';
import { Icono } from './Icono';
import { type ClaveDePantalla, DuoDePantallas } from './MuroDeSoluciones';

/**
 * Los servicios: seis renglones enormes que se abren al tocarlos.
 *
 * Al hacer clic, el renglón se pinta de azul y se despliega ahí mismo: qué es,
 * qué incluye, cómo se ve y el botón para pedirlo. No hay que irse a otra
 * página para entender el servicio (la página completa sigue estando, con su
 * enlace). Se abre de a uno por vez.
 *
 * Está hecho con <details>, el desplegable propio del navegador: funciona con
 * teclado, con lector de pantalla y sin JavaScript. El movimiento es CSS.
 */

// Qué pantallas acompañan a cada servicio cuando se abre.
const PANTALLAS: Record<string, ClaveDePantalla[]> = {
  'e-commerce': ['tienda', 'mayorista'],
  'sistemas-de-gestion': ['caja', 'deposito'],
  'crm-ia': ['chat', 'campana'],
  'marketing-digital': ['campana', 'tienda'],
  'visibilidad-en-tiempo-real': ['tablero', 'seguimiento'],
  'estudio-de-la-operacion': ['automatizacion', 'tablero'],
};

export function Capacidades() {
  const lista = servicios.orden
    .map((slug) => capacidades.lista.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <section id="capacidades" className="bg-fondo pt-20 pb-10 lg:pt-32 lg:pb-16">
      <div className="contenedor" data-revelar>
        <p className="rotulo">{servicios.etiqueta}</p>
        <h2 className="titular-2 mt-5 max-w-[20ch]">{servicios.titulo}</h2>
        <p className="mt-5 text-chico text-texto-3">Tocá un servicio para ver qué incluye.</p>
      </div>

      <ul className="mt-10 border-b border-texto/12 lg:mt-16">
        {lista.map((c, i) => (
          <li key={c.slug} data-revelar>
            <details name="servicios" className="servicio group" open={i === 0}>
              <summary className="servicio-cabeza">
                <span className="contenedor grid items-baseline gap-x-8 gap-y-2 lg:grid-cols-[3.5rem_1fr_22rem_2.5rem]">
                  <span className="hidden text-chico font-semibold text-texto-3 lg:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="renglon-servicio-nombre">{c.nombre}</span>
                  <span className="max-w-[26rem] pr-10 text-base leading-snug text-texto-2 lg:pr-0 lg:text-[1.0625rem]">
                    {servicios.gancho[c.slug]}
                  </span>
                  <span className="servicio-mas" aria-hidden />
                </span>
              </summary>

              <div className="servicio-panel">
                <div className="contenedor grid gap-x-8 gap-y-10 pt-4 pb-12 lg:grid-cols-[3.5rem_1.15fr_1fr] lg:pt-6 lg:pb-16">
                  <span className="hidden lg:block" />
                  <div>
                    <p className="max-w-[22ch] font-display text-[clamp(1.5rem,2.5vw,2.375rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-texto">
                      {c.titular}
                    </p>
                    <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-texto-2 lg:text-[1.0625rem]">{c.texto}</p>
                    <ul className="mt-7 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {c.entregables.map((e) => (
                        <li key={e} className="flex gap-2.5 text-[0.9375rem] leading-snug text-texto">
                          <span aria-hidden className="mt-[0.2em] text-marca-2">
                            ✓
                          </span>
                          {e}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                      <Link href="/#contacto" className="boton boton-primario">
                        Quiero esto
                        <Icono nombre="flecha" className="size-4" />
                      </Link>
                      <Link href={`/capacidades/${c.slug}`} className="boton boton-secundario">
                        Ver el servicio completo
                      </Link>
                    </div>
                  </div>
                  <DuoDePantallas claves={PANTALLAS[c.slug] ?? ['tablero']} className="hidden md:block" />
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
