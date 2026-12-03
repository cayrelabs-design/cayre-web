import type { Metadata } from 'next';
import { Capacidades } from '@/components/Capacidades';
import { Cierre } from '@/components/Cierre';
import { Encabezado } from '@/components/Encabezado';
import { Metodo } from '@/components/Metodo';
import { Pie } from '@/components/Pie';
import { Plataformas } from '@/components/Plataformas';
import { Portada } from '@/components/Portada';
import { Proyectos } from '@/components/Proyectos';
import { Revelador } from '@/components/Revelador';

// La dirección oficial de la portada. Sin esto, la misma página figura para
// Google en dos direcciones (con y sin "www") y se reparte el mérito.
export const metadata: Metadata = { alternates: { canonical: '/' } };

/**
 * La portada, de arriba hacia abajo:
 *
 *   Portada      el titular y el muro de soluciones
 *   Capacidades  los seis servicios, en un explorador
 *   Plataformas  los tres productos propios, en abanico, y los rubros
 *   Proyectos    lo que se hace a medida (azul pleno)
 *   Método       cómo se trabaja: el mazo de cinco pasos
 *   Cierre       la pregunta y el formulario de contacto
 */
export default function Inicio() {
  return (
    <>
      <Encabezado />
      {/* Un solo componente de cliente hace aparecer los bloques al bajar:
          las secciones siguen siendo de servidor. */}
      <Revelador />
      <main id="contenido">
        <Portada />
        <Capacidades />
        <Plataformas />
        <Proyectos />
        <Metodo />
        <Cierre />
      </main>
      <Pie />
    </>
  );
}
