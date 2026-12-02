import type { Metadata } from 'next';
import { IBM_Plex_Mono, Inter, Inter_Tight } from 'next/font/google';
import './globals.css';

// next/font descarga y aloja las tipografías en nuestro propio dominio: no hay
// pedido a Google en la visita y no hay salto de maquetado mientras carga.
//
// Tres voces, cada una con un trabajo:
//  · Inter Tight para los títulos: neutra, grande y sin peso. Es el tono de
//    una consultora de tecnología: no grita.
//  · Inter para leer.
//  · IBM Plex Mono para rótulos y datos: la letra de un tablero de control.
// Sin lista de pesos: Inter Tight es variable y viaja en un solo archivo con
// todos. (Con la lista de pesos, la herramienta de armado de Next fallaba.)
const display = Inter_Tight({
  subsets: ['latin'],
  variable: '--fuente-display',
  display: 'swap',
});

const cuerpo = Inter({
  subsets: ['latin'],
  variable: '--fuente-cuerpo',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--fuente-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://valtus.com.ar'),
  title: {
    default: 'Valtus — Hacemos crecer empresas con tecnología',
    template: '%s · Valtus',
  },
  // Es lo que muestra Google debajo del título y lo que aparece al pegar el
  // enlace en WhatsApp: dice lo mismo que la portada.
  description:
    'Consultoría en tecnología de operaciones. Estudiamos cómo opera tu empresa y construimos la tecnología que la hace rendir: sistemas de gestión, e-commerce, CRM con inteligencia artificial, marketing digital y visibilidad en tiempo real.',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Valtus',
    title: 'Valtus — Hacemos crecer empresas con tecnología',
    description:
      'Estudiamos cómo opera tu empresa y construimos la tecnología que la hace rendir.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es-AR"
      className={`${display.variable} ${cuerpo.variable} ${mono.variable} h-full antialiased`}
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
      </body>
    </html>
  );
}
