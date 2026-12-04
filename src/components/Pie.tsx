import Link from 'next/link';
import { Logotipo } from '@/components/logo';
import { contacto, redes } from '@/content/landing';
import { capacidades, plataformas, portada, servicios } from '@/content/sitio';

/**
 * El pie: el logo, el contacto y el mapa del sitio en tres columnas.
 *
 * Siempre es oscuro, esté donde esté. Las tres direcciones legales
 * (privacidad, términos y eliminación de datos) no se tocan: son las que
 * tienen cargadas las plataformas de terceros.
 */
export function Pie() {
  const año = new Date().getFullYear();
  // El mismo orden que la portada y el menú: E-commerce primero.
  const lista = servicios.orden
    .map((slug) => capacidades.lista.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <footer className="relative border-t border-texto/10 bg-fondo pt-14 pb-8 text-chico text-texto-3">
      <div className="contenedor">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Valtus, volver al inicio">
              <Logotipo size={20} />
            </Link>
            <p className="mt-5 max-w-[30ch] text-texto-2">{portada.titulo.join(' ')}</p>
            <a href={`mailto:${contacto.email}`} className="mt-4 block text-texto hover:text-marca-2">
              {contacto.email}
            </a>
            {contacto.whatsappLink && (
              <a href={contacto.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-1 block text-texto hover:text-marca-2">
                WhatsApp {contacto.whatsappVisible}
              </a>
            )}
            <p className="mt-1">{contacto.ubicacion}</p>
            <p className="mt-4 flex gap-5">
              {redes.map((red) => (
                <a key={red.nombre} href={red.url} target="_blank" rel="noopener noreferrer" className="text-texto-2 hover:text-texto">
                  {red.nombre}
                </a>
              ))}
            </p>
          </div>

          <nav aria-label="Servicios" className="flex flex-col">
            <p className="rotulo mb-3 !text-texto-3">Servicios</p>
            {lista.map((c) => (
              <Link key={c.slug} href={`/capacidades/${c.slug}`} className="py-1 text-texto-2 hover:text-texto">
                {c.nombre}
              </Link>
            ))}
          </nav>

          <nav aria-label="Plataformas" className="flex flex-col">
            <p className="rotulo mb-3 !text-texto-3">Plataformas</p>
            {plataformas.lista.map((p) => (
              <Link key={p.slug} href={`/sistemas/${p.slug}`} className="py-1 text-texto-2 hover:text-texto">
                {p.nombre}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-texto/10 pt-6">
          <p className="rotulo !text-texto-3">© {año} Valtus</p>
          <nav aria-label="Legales" className="flex flex-wrap gap-x-5">
            <Link href="/privacidad" className="hover:text-texto">
              Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-texto">
              Términos
            </Link>
            <Link href="/eliminacion-de-datos" className="hover:text-texto">
              Eliminación de datos
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
