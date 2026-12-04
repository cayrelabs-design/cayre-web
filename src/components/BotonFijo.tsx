'use client';

import { useEffect, useState } from 'react';
import { Icono } from './Icono';

/**
 * El botón de contacto que acompaña al que lee en el teléfono.
 *
 * Las páginas de servicio son largas: en el celular había un botón arriba y
 * después cinco pantallas sin ninguno. Este queda fijo abajo mientras no haya
 * otro camino a la vista: se esconde cuando se ve el botón de arriba, el
 * formulario o el pie. En pantalla ancha no aparece (ahí está el del menú).
 * Al lado, el acceso directo a WhatsApp.
 */
export function BotonFijo({ texto, whatsapp }: { texto: string; whatsapp?: string | null }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const aLaVista = new Set<Element>();
    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) aLaVista.add(entrada.target);
        else aLaVista.delete(entrada.target);
      }
      setVisible(aLaVista.size === 0);
    });
    for (const elemento of document.querySelectorAll('[data-boton-principal], #contacto, footer')) {
      observador.observe(elemento);
    }
    return () => observador.disconnect();
  }, []);

  return (
    <div className={visible ? 'boton-fijo boton-fijo-visible' : 'boton-fijo'}>
      <a href="#contacto" className="boton-fijo-principal" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
        {texto}
        <Icono nombre="flecha" className="size-4" />
      </a>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="boton-fijo-whatsapp"
          aria-label="Escribinos por WhatsApp"
          tabIndex={visible ? 0 : -1}
          aria-hidden={!visible}
        >
          <Icono nombre="whatsapp" className="size-6" />
        </a>
      )}
    </div>
  );
}
