import { ImageResponse } from 'next/og';
import { V_EXTERIOR, V_INTERIOR } from '@/components/logo';

/**
 * El ícono que usa el iPhone cuando alguien guarda el sitio en la pantalla de
 * inicio o lo comparte. Es el mismo de la pestaña (icon.svg), en el formato y
 * el tamaño que pide Apple, que no acepta el dibujo vectorial.
 */

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function Icono() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#142041',
        }}
      >
        <svg width="130" height="97" viewBox="0 0 120 89.25">
          <polygon points={V_EXTERIOR} fill="#ffffff" />
          <polygon points={V_INTERIOR} fill="#ffffff" />
        </svg>
      </div>
    ),
    size,
  );
}
