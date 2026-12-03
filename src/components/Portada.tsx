import Link from 'next/link';
import { clientes } from '@/content/landing';
import { capacidades, cierre, portada, servicios } from '@/content/sitio';
import { logoPublicado } from '@/lib/logos';
import { aSlug } from '@/lib/slug';
import { Icono } from './Icono';
import { Marca } from './Marca';
import { MuroDeSoluciones } from './MuroDeSoluciones';

/**
 * La portada.
 *
 * Tres cosas, en este orden: una frase enorme que dice qué gana el cliente, el
 * muro con todo lo que Valtus hace a la vez, y el botón para pedir la reunión.
 * Abajo, la cinta con los servicios y los logos de quienes ya trabajan con
 * Valtus: lo primero que busca alguien que está por contratar.
 */
export function Portada() {
  const nombres = servicios.orden
    .map((slug) => capacidades.lista.find((c) => c.slug === slug)?.nombre)
    .filter(Boolean) as string[];

  return (
    <section id="inicio" className="relative overflow-hidden bg-fondo">
      <div className="relative">
        <MuroDeSoluciones />

        <div className="contenedor relative flex min-h-[calc(100svh-5rem)] flex-col justify-end pt-[36svh] pb-10 lg:justify-center lg:pt-16 lg:pb-16">
          <p className="rotulo rotulo-portada">{portada.etiqueta}</p>

          <h1 className="titular-0 mt-5 lg:mt-7">
            {portada.titulo.map((renglon, i) => (
              <span key={renglon} className="renglon">
                <span
                  className={i === portada.titulo.length - 1 ? 'text-marca-2' : undefined}
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  {renglon}{' '}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-[31rem] text-lectura leading-relaxed text-texto-2 lg:mt-8">{portada.bajada}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
            <Link href="#contacto" className="boton boton-primario boton-grande">
              {portada.ctaPrincipal}
              <Icono nombre="flecha" className="size-4" />
            </Link>
            <Link href="#capacidades" className="boton boton-secundario boton-grande">
              {portada.ctaSecundario}
            </Link>
          </div>
        </div>
      </div>

      {/* La cinta: los servicios pasando, en letra grande. */}
      <div className="cinta border-y border-texto/12 py-5 lg:py-7" aria-hidden>
        <div className="cinta-pista">
          {[0, 1].map((copia) => (
            <ul key={copia} className="cinta-tanda">
              {nombres.map((nombre) => (
                <li key={nombre}>{nombre}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Quiénes ya trabajan con Valtus. */}
      <div className="contenedor py-9 lg:py-11">
        <div className="flex flex-col items-center gap-7 lg:flex-row lg:gap-14">
          <p className="flex-none text-chico text-texto-3">{cierre.clientesTitulo}</p>
          <ul className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-6 sm:flex-nowrap sm:justify-between">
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
      </div>
    </section>
  );
}
