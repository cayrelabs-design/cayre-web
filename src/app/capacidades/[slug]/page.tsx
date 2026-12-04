import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PaginaCapacidad } from '@/components/PaginaCapacidad';
import { capacidadPorSlug, capacidades } from '@/content/sitio';

/**
 * Una página por capacidad: /capacidades/e-commerce, /capacidades/crm-ia,
 * /capacidades/marketing-digital, y las otras tres.
 *
 * Salen todas de la misma lista (src/content/sitio.ts). Agregar una capacidad
 * a esa lista crea su página sola.
 */

// Se arman al publicar, no en cada visita: son páginas fijas.
export function generateStaticParams() {
  return capacidades.lista.map((c) => ({ slug: c.slug }));
}

// Cualquier otra dirección da "página no encontrada".
export const dynamicParams = false;

export async function generateMetadata(props: PageProps<'/capacidades/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const c = capacidadPorSlug(slug);
  if (!c) return {};
  return {
    title: c.tituloSeo ?? c.nombre,
    description: c.resumen,
    alternates: { canonical: `/capacidades/${c.slug}` },
    openGraph: { title: `${c.tituloSeo ?? c.nombre} · Valtus`, description: c.resumen },
  };
}

export default async function Capacidad(props: PageProps<'/capacidades/[slug]'>) {
  const { slug } = await props.params;
  const c = capacidadPorSlug(slug);
  if (!c) notFound();
  return <PaginaCapacidad c={c} />;
}
