import type { Metadata } from 'next';
import { Asesor } from '@/components/Asesor';
import { Capacidades } from '@/components/Capacidades';
import { Cierre } from '@/components/Cierre';
import { Encabezado } from '@/components/Encabezado';
import { Metodo } from '@/components/Metodo';
import { Pie } from '@/components/Pie';
import { Plataformas } from '@/components/Plataformas';
import { Portada } from '@/components/Portada';
import { Revelador } from '@/components/Revelador';
import { contacto, redes, whatsappNumero } from '@/content/landing';

// La dirección oficial de la portada. Sin esto, la misma página figura para
// Google en dos direcciones (con y sin "www") y se reparte el mérito.
export const metadata: Metadata = { alternates: { canonical: '/' } };

/**
 * La portada, de arriba hacia abajo:
 *
 *   Portada      el titular y el muro de soluciones
 *   Capacidades  los siete servicios, en un explorador
 *   Plataformas  los tres productos propios, en abanico, y los rubros
 *   Asesor       el chat con nuestro asesor de IA (la única sección clara)
 *   Método       cómo se trabaja: el mazo de cinco pasos
 *   Cierre       la pregunta y el formulario de contacto
 */
// Quién es Valtus, en el formato que leen Google y los buscadores: nombre,
// dirección del sitio, contacto y redes. Sin personas: la empresa.
const organizacion = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Valtus',
  url: 'https://www.valtus.com.ar',
  logo: 'https://www.valtus.com.ar/marca/valtus-logo.png',
  description: 'Consultora en tecnología de operaciones: e-commerce, sistemas de gestión, CRM con inteligencia artificial, marketing digital y dashboards.',
  areaServed: 'AR',
  email: contacto.email,
  sameAs: redes.map((r) => r.url),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: `+${whatsappNumero}`,
    email: contacto.email,
    availableLanguage: 'es',
    areaServed: 'AR',
  },
};

export default function Inicio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacion).replace(/</g, '\\u003c') }}
      />
      <Encabezado />
      {/* Un solo componente de cliente hace aparecer los bloques al bajar:
          las secciones siguen siendo de servidor. */}
      <Revelador />
      <main id="contenido">
        <Portada />
        <Capacidades />
        <Plataformas />
        <Asesor />
        <Metodo />
        <Cierre />
      </main>
      <Pie />
    </>
  );
}
