import Link from 'next/link';
import { proyectos, type Proyecto } from '@/content/sitio';
import { Icono } from './Icono';

/**
 * Lo que se hace a medida.
 *
 * Una doble página de revista, y la única sección clara de la portada: tres
 * fotos de distinto tamaño y a distinta altura, cada una con su epígrafe
 * debajo. Sin tarjetas, sin íconos y sin dibujos: una foto grande dice más
 * rápido de qué trata cada proyecto.
 *
 * Las fotos son de uso libre (FOTOS_DE_MUESTRA.md) e ilustran el tipo de
 * operación; no son de ningún cliente. Sin cartel de avance: es un sitio
 * comercial y cada proyecto se cuenta como una solución (decisión del dueño,
 * 2/12/2026).
 */

// La foto de cada proyecto: archivo en /public/muestras y su tamaño real.
const FOTOS: Record<Proyecto['clave'], { archivo: string; ancho: number; alto: number }> = {
  ecosistema: { archivo: 'medida-local', ancho: 900, alto: 1125 },
  logistica: { archivo: 'medida-logistica', ancho: 800, alto: 1067 },
  deposito: { archivo: 'medida-deposito', ancho: 1000, alto: 750 },
};

function Pieza({ clave, numero, forma, className = '' }: { clave: Proyecto['clave']; numero: number; forma: string; className?: string }) {
  const p = proyectos.lista.find((x) => x.clave === clave)!;
  const foto = FOTOS[clave];
  return (
    <article className={`revista-pieza ${className}`} data-revelar>
      <div className={`revista-foto ${forma}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- foto ya optimizada, del tamaño en que se muestra */}
        <img src={`/muestras/${foto.archivo}.webp`} alt="" width={foto.ancho} height={foto.alto} loading="lazy" decoding="async" />
      </div>
      <div className="revista-epigrafe">
        <span className="revista-num" aria-hidden>
          {String(numero).padStart(2, '0')}
        </span>
        <div>
          <p className="text-chico font-semibold text-marca-2">{p.sector}</p>
          <h3 className="mt-1.5 text-[clamp(1.375rem,1.9vw,1.75rem)] leading-[1.12] font-semibold tracking-[-0.03em]">{p.titulo}</h3>
          <p className="mt-2.5 max-w-[34rem] text-base leading-normal text-texto-2">{p.texto}</p>
        </div>
      </div>
    </article>
  );
}

export function Proyectos() {
  return (
    <section id="proyectos" className="clara py-16 lg:py-24">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20" data-revelar>
          <div>
            <p className="rotulo">{proyectos.etiqueta}</p>
            <h2 className="titular-1 desliza mt-5 max-w-[13ch]">{proyectos.titulo}</h2>
          </div>
          <div className="lg:pb-3">
            <p className="max-w-[30rem] text-lectura leading-relaxed text-texto-2">{proyectos.texto}</p>
            <Link href="/#contacto" className="group mt-5 inline-flex items-center gap-2 border-b border-texto/30 pb-1 text-base font-semibold text-texto transition-colors hover:border-texto">
              Contanos qué necesitás resolver
              <Icono nombre="flecha" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="revista mt-10 lg:mt-14">
          <div className="revista-columna">
            <Pieza clave="ecosistema" numero={1} forma="aspect-[4/5]" />
          </div>
          <div className="revista-columna">
            <Pieza clave="logistica" numero={2} forma="aspect-[4/3]" />
            <Pieza clave="deposito" numero={3} forma="aspect-[4/3] lg:aspect-square" className="revista-corrida" />
          </div>
        </div>
      </div>
    </section>
  );
}
