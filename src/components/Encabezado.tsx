'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Logotipo } from '@/components/logo';
import { contacto } from '@/content/landing';
import { menu } from '@/content/sitio';

/**
 * La barra de arriba: el logo, cuatro secciones y el contacto.
 *
 * `contactoEnLaPagina`: la página tiene su propio formulario al pie (las de
 * cada capacidad y cada sistema). El botón baja a ese formulario en vez de
 * llevar a la portada: el visitante no pierde la página que estaba leyendo.
 */
export function Encabezado({ contactoEnLaPagina = false }: { contactoEnLaPagina?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const haciaContacto = contactoEnLaPagina ? '#contacto' : '/#contacto';

  return (
    <header className="sticky top-0 z-50 border-b border-texto/10 bg-fondo/85 backdrop-blur-md">
      {/* Con el teléfono acostado la pantalla mide menos de 400 px de alto: la
          barra se achica para no llevarse la quinta parte. */}
      <div className="contenedor flex h-20 items-center justify-between gap-6 [@media(max-height:480px)]:h-13">
        <Link href="/" aria-label="Valtus, volver al inicio" className="shrink-0">
          <Logotipo size={21} />
        </Link>

        <nav aria-label="Secciones" className="hidden items-center gap-9 lg:flex">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-chico text-texto-2 transition-colors duration-300 hover:text-texto"
            >
              {item.etiqueta}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={haciaContacto} className="boton boton-secundario hidden !min-h-[2.625rem] !px-5 !text-chico sm:inline-flex">
            Contacto
          </Link>
          <button
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="nav-movil"
            className="rotulo !text-texto min-h-11 px-1 lg:hidden"
          >
            {abierto ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>

      {abierto && (
        <nav
          id="nav-movil"
          aria-label="Secciones"
          className="max-h-[70vh] overflow-y-auto border-t border-texto/10 bg-fondo pb-8 lg:hidden"
        >
          <div className="contenedor flex flex-col">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setAbierto(false)}
                className="border-b border-texto/10 py-4 font-display text-titulo-3 font-medium tracking-tight text-texto"
              >
                {item.etiqueta}
              </Link>
            ))}
            <Link href={haciaContacto} onClick={() => setAbierto(false)} className="boton boton-primario mt-6 w-full">
              Hablemos de tu operación
            </Link>
            <a href={`mailto:${contacto.email}`} className="mt-3 justify-center text-chico text-texto-3">
              {contacto.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
