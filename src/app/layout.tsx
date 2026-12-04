import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Flotantes } from '@/components/Flotantes';
import { agenteActivo } from '@/lib/agente/activo';

// next/font descarga y aloja las tipografías en nuestro propio dominio: no hay
// pedido a Google en la visita y no hay salto de maquetado mientras carga.
//
// Dos voces:
//  · Archivo para todo. Es una sola letra con ancho variable: los títulos la
//    usan ensanchada (ancha y contundente, la eligió Leo el 2/12/2026) y el
//    texto de lectura, en su ancho normal. El ensanchado se pide en
//    globals.css (font-stretch).
//  · IBM Plex Mono para los datos de los dibujos.
// Sin lista de pesos: es variable y viaja en un solo archivo con todos. (Con
// la lista de pesos, la herramienta de armado de Next fallaba.)
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--fuente-archivo',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--fuente-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  // Con www: es la dirección en la que el sitio responde (la otra redirige).
  metadataBase: new URL('https://www.valtus.com.ar'),
  title: {
    default: 'Valtus — Hacemos crecer empresas con tecnología',
    template: '%s · Valtus',
  },
  // Es lo que muestra Google debajo del título y lo que aparece al pegar el
  // enlace en WhatsApp. Hasta 160 caracteres: lo que pasa de ahí, Google lo corta.
  description:
    'Hacemos crecer tu empresa con tecnología: tienda online, sistema de gestión, CRM con inteligencia artificial, marketing digital y dashboards. En Argentina.',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Valtus',
    title: 'Valtus — Hacemos crecer empresas con tecnología',
    description:
      'Estudiamos cómo funciona tu negocio y construimos lo que necesita para vender más y trabajar mejor.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // El sitio se desliza suave al saltar a una sección. data-scroll-behavior
    // le avisa a Next que, al cambiar de página, suba arriba de golpe: sin
    // él, el deslizamiento se cortaba y la página nueva arrancaba por la mitad.
    <html
      lang="es-AR"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        {/* Si el navegador no corre JavaScript, el observador que revela los
            bloques al hacer scroll nunca arranca y la página quedaría vacía.
            Esto lo desarma: una animación no puede esconder información. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: '[data-revelar]{opacity:1 !important;transform:none !important}',
            }}
          />
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-marca focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        {children}
        {/* El chat con el agente solo aparece si su clave está cargada. */}
        <Flotantes chat={agenteActivo()} />
      </body>
    </html>
  );
}
