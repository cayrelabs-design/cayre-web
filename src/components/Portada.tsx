import Link from 'next/link';
import { capacidades, portada } from '@/content/sitio';
import { Icono } from './Icono';
import { MapaOperacion } from './MapaOperacion';

/**
 * La portada.
 *
 * Una sola idea: la operación vista desde arriba, como en una sala de control.
 * Es la mirada de quien estudia una empresa entera. El mapa es una
 * ilustración (así lo dice el rótulo) y se dibuja sin imágenes ni librerías,
 * así que lo primero que carga es el titular.
 *
 * En pantalla ancha el texto va a la izquierda y el mapa ocupa el resto. En el
 * teléfono el mapa queda arriba y el texto debajo.
 */
export function Portada() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-fondo">
      <MapaOperacion
        variante="portada"
        className="absolute inset-x-0 top-0 h-[52svh] w-full lg:inset-0 lg:h-full"
      />
      <div className="velo-portada" />

      <p className="rotulo absolute top-8 right-[clamp(1.375rem,4.4vw,4rem)] hidden items-center gap-2.5 !text-texto lg:flex" aria-hidden>
        <span className="latir size-2 rounded-full bg-ok" />
        En vivo
        <span className="ml-3 text-texto-3">Ilustración</span>
      </p>

      <div className="contenedor relative flex min-h-[calc(100svh-5rem)] flex-col justify-end lg:justify-between">
        <div className="max-w-[46.25rem] pt-[34svh] pb-10 lg:pt-[clamp(4rem,11svh,6.5rem)] lg:pb-0">
          <p className="rotulo">{portada.etiqueta}</p>

          {/* El titular no lleva animación de entrada: es el elemento más
              grande de la pantalla y el que mide Google para la velocidad. */}
          <h1 className="titular-1 mt-5 lg:mt-7">{portada.titulo}</h1>

          <p className="mt-5 max-w-[37.5rem] text-lectura leading-relaxed text-texto-2 lg:mt-7">
            <span className="lg:hidden">{portada.bajadaCorta}</span>
            <span className="hidden lg:inline">{portada.bajada}</span>
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
            <Link href="#contacto" className="boton boton-primario">
              {portada.ctaPrincipal}
              <Icono nombre="flecha" className="size-4" />
            </Link>
            <Link href="#proyectos" className="boton hidden text-texto hover:text-marca-2 sm:inline-flex">
              {portada.ctaSecundario}
            </Link>
          </div>
        </div>

        {/* Las seis capacidades, nombradas desde la primera pantalla: el que
            entra tiene que leer "e-commerce", "CRM + IA" y "marketing
            digital" sin bajar. */}
        <ul className="grid grid-cols-2 gap-x-4 border-t border-texto/15 py-5 lg:mt-12 lg:grid-cols-6 lg:py-0">
          {capacidades.lista.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={`/capacidades/${c.slug}`}
                className="group block w-full py-1.5 lg:pt-6 lg:pb-7"
              >
                <span className="rotulo hidden lg:block">{String(i + 1).padStart(2, '0')}</span>
                <span className="block text-chico text-texto-2 transition-colors duration-300 group-hover:text-marca-2 lg:mt-2.5 lg:font-display lg:text-[1.125rem] lg:font-medium lg:tracking-tight lg:text-texto">
                  {c.nombre}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
