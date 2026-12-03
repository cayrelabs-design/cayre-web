import Link from 'next/link';
import { SISTEMAS } from '@/content/productos';
import { plataformas } from '@/content/sitio';
import { Icono } from './Icono';
import { type ClaveDePantalla, DuoDePantallas } from './MuroDeSoluciones';

/**
 * Las plataformas propias: un selector y un escenario.
 *
 * Arriba, los tres productos como botones grandes. Al tocar uno, el escenario
 * de abajo cambia: titular, qué hace, cómo se ve y los botones. No hay que
 * salir de la portada para comparar los tres.
 *
 * Los botones son, por dentro, una opción de tres (<input type="radio">) y el
 * cambio lo hace el CSS: anda sin JavaScript y se maneja con las flechas del
 * teclado. Los datos de cada producto salen de src/content/productos.ts, los
 * mismos de su página.
 */

const PANTALLAS: Record<string, ClaveDePantalla[]> = {
  valtus360: ['tablero', 'deposito'],
  crm: ['chat', 'campana'],
  pos: ['caja', 'tienda'],
};

export function Plataformas() {
  return (
    <section id="plataformas" className="plataformas bg-fondo pt-20 lg:pt-32">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20" data-revelar>
          <div>
            <p className="rotulo">{plataformas.etiqueta}</p>
            <h2 className="titular-1 desliza mt-5">{plataformas.titulo}</h2>
          </div>
          <p className="max-w-[30rem] text-lectura leading-relaxed text-texto-2 lg:pb-3">{plataformas.texto}</p>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-3 lg:mt-20" role="radiogroup" aria-label="Elegí una plataforma" data-revelar>
          {plataformas.lista.map((p, i) => (
            <label key={p.slug} className="selector-opcion">
              <input type="radio" name="plataforma" value={p.slug} defaultChecked={i === 0} className="sr-only" />
              <span className="selector-rubro">{p.rubro}</span>
              <span className="selector-nombre">{p.nombre}</span>
            </label>
          ))}
        </div>

        {plataformas.lista.map((p) => {
          const sistema = SISTEMAS.find((s) => s.slug === p.slug);
          if (!sistema) return null;
          return (
            <div key={p.slug} className="escenario" data-plataforma={p.slug}>
              <div>
                <p className="max-w-[18ch] font-display text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-texto">
                  {sistema.titular}
                </p>
                <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-texto-2 lg:text-[1.0625rem]">{sistema.bajada}</p>
                <ul className="mt-7 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {sistema.funciones.slice(0, 6).map((f) => (
                    <li key={f} className="flex gap-2.5 text-[0.9375rem] leading-snug text-texto">
                      <span aria-hidden className="mt-[0.2em] text-marca-2">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="/#contacto" className="boton boton-primario">
                    Quiero verlo funcionando
                    <Icono nombre="flecha" className="size-4" />
                  </Link>
                  <Link href={`/sistemas/${p.slug}`} className="boton boton-secundario">
                    Conocer {p.nombre}
                  </Link>
                </div>
              </div>
              <DuoDePantallas claves={PANTALLAS[p.slug] ?? ['tablero']} className="hidden md:block" />
            </div>
          );
        })}
      </div>

      {/* Los rubros, pasando. Quien lee la página por voz los recibe como
          una lista común. */}
      <div className="cinta cinta-contorno mt-20 border-y border-texto/12 py-6 lg:mt-28 lg:py-9">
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
