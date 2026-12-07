'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Chispa, Conversacion } from '@/components/Conversacion';

/**
 * La ventana flotante del chat con el asesor de Valtus.
 *
 * La conversación en sí está en `Conversacion.tsx`: acá solo viven el botón y
 * la ventana que la contiene.
 *
 * En la portada el chat ya está a la vista, en su propia sección (#asesor):
 * ahí el botón no abre una segunda ventana, lleva a esa sección. Así el
 * visitante tiene una sola conversación y no dos.
 *
 * Se abre con su botón o desde cualquier parte de la web con
 * `window.dispatchEvent(new Event('valtus:abrir-agente'))`.
 */
const DEGRADADO = 'linear-gradient(90deg, #1089c6, #4fb4ee)';

export function ChatDelAgente({ whatsapp }: { whatsapp: string | null }) {
  const enPortada = usePathname() === '/';
  const [abierto, setAbierto] = useState(false);
  // Una vez abierta, la ventana queda montada: cerrarla no borra la charla.
  const [usado, setUsado] = useState(false);
  // En la portada, mientras la sección del asesor está en pantalla, el botón
  // sobra: el chat ya está ahí.
  const [aLaVista, setALaVista] = useState(false);

  useEffect(() => {
    const seccion = enPortada ? document.getElementById('asesor') : null;
    if (!seccion) return;
    const observador = new IntersectionObserver(([e]) => setALaVista(e.isIntersecting), { threshold: 0.25 });
    observador.observe(seccion);
    return () => {
      observador.disconnect();
      setALaVista(false);
    };
  }, [enPortada]);

  useEffect(() => {
    const abrir = () => {
      if (enPortada) document.getElementById('asesor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else {
        setUsado(true);
        setAbierto(true);
      }
    };
    window.addEventListener('valtus:abrir-agente', abrir);
    return () => window.removeEventListener('valtus:abrir-agente', abrir);
  }, [enPortada]);

  useEffect(() => {
    if (!abierto) return;
    const cerrarConEscape = (tecla: KeyboardEvent) => {
      if (tecla.key === 'Escape') setAbierto(false);
    };
    window.addEventListener('keydown', cerrarConEscape);
    return () => window.removeEventListener('keydown', cerrarConEscape);
  }, [abierto]);

  const boton =
    'flex h-12 items-center gap-2 rounded-full border border-white/15 bg-superficie-2 pr-4 pl-3 text-sm font-semibold text-white shadow-[0_16px_36px_-12px_rgba(2,14,34,0.8)] transition-transform duration-300 hover:-translate-y-0.5';
  const contenido = (
    <>
      <span className="grid size-7 place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
        <Chispa className="size-4" />
      </span>
      Hablá con un asesor
    </>
  );

  if (enPortada) {
    if (aLaVista) return null;
    return (
      <a href="#asesor" className={boton}>
        {contenido}
      </a>
    );
  }

  return (
    <>
      {!abierto && (
        <button
          type="button"
          onClick={() => {
            setUsado(true);
            setAbierto(true);
          }}
          className={boton}
        >
          {contenido}
        </button>
      )}
      {usado && (
        <section
          role="dialog"
          aria-label="Chat con el asesor de Valtus"
          hidden={!abierto}
          className="fixed inset-x-3 bottom-3 z-50 h-[min(36rem,calc(100dvh-1.5rem))] overflow-hidden rounded-2xl border border-white/12 shadow-[0_32px_80px_-20px_rgba(2,14,34,0.9)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[23rem]"
        >
          <Conversacion whatsapp={whatsapp} alCerrar={() => setAbierto(false)} enfocar />
        </section>
      )}
    </>
  );
}
