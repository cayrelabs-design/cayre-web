import type { Metadata } from 'next';
import Link from 'next/link';
import { Encabezado } from '@/components/Encabezado';
import { MapaOperacion } from '@/components/MapaOperacion';
import { Pie } from '@/components/Pie';

export const metadata: Metadata = {
  title: 'Esta página no existe',
  robots: { index: false, follow: true },
};

/**
 * La página de "no existe". Sin esto, el que entra por un enlace viejo o mal
 * escrito ve la pantalla blanca de Next.js en inglés y se va. Acá se queda en
 * el sitio, con el menú y un camino de vuelta.
 *
 * Usa el mapa de la portada: la página que buscaba es una unidad fuera de ruta.
 */
export default function NoEncontrada() {
  return (
    <>
      <Encabezado />
      <main id="contenido" className="relative overflow-hidden bg-fondo">
        <MapaOperacion variante="portada" className="absolute inset-x-0 top-0 h-[52svh] w-full lg:inset-0 lg:h-full" />
        <div className="velo-portada" />
        <div className="contenedor relative flex min-h-[calc(100svh-5rem)] flex-col justify-end pb-16 lg:justify-center lg:pb-0">
          <p className="rotulo !text-alerta">Error 404 · Fuera de ruta</p>
          <h1 className="titular-1 mt-6 max-w-[12ch]">Esta dirección no está en el mapa.</h1>
          <p className="mt-7 max-w-[30rem] text-lectura leading-relaxed text-texto-2">
            El enlace está viejo o mal escrito. Lo que buscás está en el inicio.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="boton boton-primario">
              Volver al inicio
            </Link>
            <Link href="/#contacto" className="boton boton-secundario">
              Escribinos
            </Link>
          </div>
        </div>
      </main>
      <Pie />
    </>
  );
}
