import { ImageResponse } from 'next/og';
import { V_EXTERIOR, V_INTERIOR } from '@/components/logo';
import { portada } from '@/content/sitio';

/**
 * La imagen que aparece cuando alguien comparte el link por WhatsApp,
 * LinkedIn o Instagram.
 *
 * Sin esto el link se ve como una tarjeta de texto pelado. Y el que nos
 * recomienda por WhatsApp está haciendo trabajo comercial gratis: lo mínimo es
 * que el link se vea bien.
 *
 * Se dibuja con código al construir el sitio, así que usa el titular real de
 * la portada: si mañana cambia el titular, la imagen cambia sola.
 */

export const alt = 'Valtus — Hacemos crecer empresas con tecnología';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Imagen() {
  const tituloPortada = portada.titulo.join(" ");
  const corte = tituloPortada.lastIndexOf('.', tituloPortada.length - 2);
  const principio = corte > 0 ? tituloPortada.slice(0, corte + 1) : tituloPortada;
  const remate = corte > 0 ? tituloPortada.slice(corte + 1).trim() : '';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#05080f',
          color: '#f4f5f7',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* La doble V del logo, con los mismos puntos que src/components/logo.tsx. */}
          <svg width="86" height="64" viewBox="0 0 120 89.25">
            <polygon points={V_EXTERIOR} fill="#4fb4ee" />
            <polygon points={V_INTERIOR} fill="#4fb4ee" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 3 }}>VALTUS</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 500, lineHeight: 1.02, letterSpacing: -3.5 }}>
            {principio}
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2.5,
              color: '#4fb4ee',
            }}
          >
            {remate}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 28, color: '#aab2c5' }}>{portada.etiqueta}</div>
      </div>
    ),
    size,
  );
}
