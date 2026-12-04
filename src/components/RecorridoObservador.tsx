'use client';

import { useEffect, useRef } from 'react';

/**
 * Le dice al recorrido qué tramo está en el centro de la pantalla.
 *
 * No dibuja nada: anota el número del tramo en el bloque (`data-activo`) y el
 * CSS hace el resto. También anota que está funcionando (`data-vivo`): recién
 * ahí se apagan los tramos que no están en el centro. Si esto no corre, no se
 * apaga ninguno.
 */
export function RecorridoObservador() {
  const ancla = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bloque = ancla.current?.closest<HTMLElement>('.recorrido');
    if (!bloque || !('IntersectionObserver' in window)) return;

    const tramos = [...bloque.querySelectorAll<HTMLElement>('.recorrido-tramo')];
    bloque.dataset.vivo = 'true';

    // El activo es el último tramo que ya empezó a cruzar el medio de la
    // pantalla. Se calcula por posición, no por el aviso: así queda bien
    // también si el visitante salta de golpe (tecla Fin, barra, un enlace).
    const elegir = () => {
      const medio = window.innerHeight / 2;
      let activo = 0;
      tramos.forEach((tramo, i) => {
        if (tramo.getBoundingClientRect().top <= medio) activo = i;
      });
      bloque.dataset.activo = String(activo);
    };
    // Una franja angosta en el medio: avisa cada vez que un tramo entra o sale de ella.
    const observador = new IntersectionObserver(elegir, { rootMargin: '-48% 0px -48% 0px' });
    for (const tramo of tramos) observador.observe(tramo);

    return () => {
      observador.disconnect();
      delete bloque.dataset.vivo;
    };
  }, []);

  return <span ref={ancla} hidden />;
}
