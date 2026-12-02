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
 * La portada: seis secciones, oscuras y claras alternadas.
 *
 *   Portada      (oscura)  qué es Valtus, y el mapa de operación
 *   Capacidades  (clara)   los seis frentes
 *   Proyectos    (clara)   en qué se está trabajando
 *   Método       (oscura)  cómo se trabaja
 *   Plataformas  (clara)   los sistemas propios y las industrias
 *   Cierre       (oscura)  clientes y contacto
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
        <Proyectos />
        <Metodo />
        <Plataformas />
        <Cierre />
      </main>
      <Pie />
    </>
  );
}
