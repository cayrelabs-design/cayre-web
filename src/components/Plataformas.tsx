import Link from 'next/link';
import { SISTEMAS } from '@/content/productos';
import { plataformas } from '@/content/sitio';
import { Icono } from './Icono';
import { type ClaveDePantalla, RacimoDePantallas } from './MuroDeSoluciones';

/**
 * Las plataformas propias: tres paneles que se abren como un abanico.
 *
 * Los tres productos están uno al lado del otro. El elegido ocupa casi todo
 * el ancho, en azul pleno, con sus pantallas en perspectiva, qué hace y los
 * botones; los otros dos quedan como franjas angostas con el nombre. Al tocar
 * una franja, se abre esa y se cierra la anterior.
 *
 * Por dentro es una opción de tres (<input type="radio">, con la franja como
 * su etiqueta) y el cambio lo hace el CSS: anda sin JavaScript y se recorre
 * con las flechas del teclado. En el teléfono los paneles van uno debajo del
 * otro. Los datos salen de src/content/productos.ts, los mismos de cada
 * página.
 */

const PANTALLAS: Record<string, ClaveDePantalla[]> = {
  valtus360: ['tablero', 'deposito', 'mayorista'],
  crm: ['chat', 'campana', 'tablero'],
  pos: ['caja', 'tienda', 'deposito'],
};

export function Plataformas() {
  return (
    <section id="plataformas" className="bg-fondo pt-10 lg:pt-16">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20" data-revelar>
          <div>
            <p className="rotulo">{plataformas.etiqueta}</p>
            <h2 className="titular-1 desliza mt-5">{plataformas.titulo}</h2>
          </div>
          <p className="max-w-[30rem] text-lectura leading-relaxed text-texto-2 lg:pb-3">{plataformas.texto}</p>
        </div>

        <div className="abanico mt-10 lg:mt-16" role="radiogroup" aria-label="Elegí una plataforma" data-revelar>
          {plataformas.lista.map((p, i) => {
            const sistema = SISTEMAS.find((s) => s.slug === p.slug);
            if (!sistema) return null;
            return (
              <div key={p.slug} className="abanico-panel">
                <input
                  type="radio"
                  name="plataforma"
                  id={`plataforma-${p.slug}`}
                  value={p.slug}
                  defaultChecked={i === 0}
                  className="sr-only"
                />

                {/* Cerrado: la franja con el nombre. Es lo que se toca. */}
                <label htmlFor={`plataforma-${p.slug}`} className="abanico-cerrado">
                  <span className="abanico-mas" aria-hidden />
                  <span className="abanico-nombre">{p.nombre}</span>
                  <span className="abanico-rubro">{p.rubro}</span>
                </label>

                {/* Abierto: la escena completa. */}
                <div className="abanico-abierto">
                  <RacimoDePantallas claves={PANTALLAS[p.slug] ?? ['tablero', 'tienda', 'chat']} />
                  <div className="escena-ficha">
                    <p className="text-chico font-semibold text-marca-2">{p.rubro}</p>
                    <h3 className="mt-2 text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
                      {p.nombre}
                    </h3>
                    <p className="mt-4 max-w-[26rem] text-lectura leading-snug text-texto">{sistema.titular}</p>
                    <ul className="mt-6 grid max-w-[30rem] gap-y-2">
                      {sistema.funciones.slice(0, 4).map((f) => (
                        <li key={f} className="flex gap-2.5 text-[0.9375rem] leading-snug text-texto-2">
                          <span aria-hidden className="mt-[0.2em] text-marca-2">
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link href="/#contacto" className="boton boton-primario">
                        Quiero verlo funcionando
                        <Icono nombre="flecha" className="size-4" />
                      </Link>
                      <Link href={`/sistemas/${p.slug}`} className="boton boton-secundario">
                        Conocer {p.nombre}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Los rubros, pasando. Quien lee la página por voz los recibe como
          una lista común. */}
      <div className="cinta cinta-contorno mt-16 border-y border-texto/12 py-6 lg:mt-24 lg:py-9">
        <p className="sr-only">Rubros: {plataformas.industrias.join(', ')}.</p>
        <div className="cinta-pista" aria-hidden style={{ animationDirection: 'reverse' }}>
          {[0, 1].map((copia) => (
            <ul key={copia} className="cinta-tanda">
              {plataformas.industrias.map((industria) => (
                <li key={industria}>{industria}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
