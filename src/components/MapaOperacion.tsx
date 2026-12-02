import { armarMapa, type OpcionesDeMapa } from '@/lib/mapa';

/**
 * El mapa de operación, dibujado.
 *
 * Es un SVG que se arma en el servidor: no hay lienzo, no hay librería y no
 * corre nada de JavaScript en el navegador. Lo único que se mueve son las
 * unidades, que recorren sus rutas con una animación de CSS.
 *
 * Con "menos movimiento" activado las unidades quedan quietas en su lugar: el
 * mapa se sigue leyendo igual, porque lo que cuenta son las rutas y los
 * rótulos, no que algo se desplace.
 *
 * Los nombres de unidades y centros son de ilustración. No son datos de nadie.
 */

const PORTADA: OpcionesDeMapa = {
  ancho: 1440,
  alto: 900,
  semilla: 7,
  paso: 46,
  giro: -14,
  centroX: 0.68,
  desdeX: 420,
  rutas: [
    [[-7, -6], [0, 3], [5, 0], [0, 5], [6, 0], [0, 4]],
    [[2, -7], [0, 4], [-6, 0], [0, 6], [9, 0]],
    [[7, -5], [0, 6], [-4, 0], [0, 5], [-7, 0]],
    [[-4, 6], [8, 0], [0, -3], [5, 0]],
  ],
  centros: [
    [1, 4, 'CROSS-DOCK 02'],
    [2, 0, 'CENTRO DE DISTRIBUCIÓN 03'],
    [0, 5, ''],
    [3, 3, ''],
  ],
  unidades: [
    [0, 'U-07', 'EN RUTA', false, 0.34],
    [1, 'U-12', 'ENTREGANDO', false, 0.2],
    [2, 'U-21', 'DEMORA', true, 0.52],
    [3, '', '', false, 0.25],
    [1, '', '', false, 0.72],
    [0, '', '', false, 0.8],
    [2, '', '', false, 0.1],
  ],
};

const FICHA: OpcionesDeMapa = {
  ancho: 418,
  alto: 296,
  semilla: 11,
  paso: 30,
  giro: -14,
  centroX: 0.5,
  rutas: [
    [[-5, -3], [0, 3], [4, 0], [0, 3], [5, 0]],
    [[4, -4], [0, 4], [-6, 0], [0, 4]],
    [[-2, 4], [6, 0], [0, -2]],
  ],
  centros: [
    [0, 0, ''],
    [1, 0, ''],
    [0, 4, ''],
  ],
  unidades: [
    [0, 'U-07', 'EN RUTA', false, 0.3],
    [1, '', '', false, 0.55],
    [2, 'U-21', 'DEMORA', true, 0.35],
    [0, '', '', false, 0.78],
  ],
};

export function MapaOperacion({
  variante,
  className = '',
}: {
  variante: 'portada' | 'ficha';
  className?: string;
}) {
  const grande = variante === 'portada';
  const o = grande ? PORTADA : FICHA;
  const mapa = armarMapa(o);
  const letra = grande ? 10.5 : 8;
  const radio = grande ? 5 : 4;
  const grosor = grande ? 1.8 : 1.5;
  const filtro = `resplandor-${variante}`;

  return (
    <svg
      viewBox={`0 0 ${o.ancho} ${o.alto}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
      className={className}
    >
      <defs>
        <filter id={filtro} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={grande ? 5 : 3} />
        </filter>
      </defs>

      <path d={mapa.manzanas} fill="#0a1120" stroke="#111b30" strokeWidth="1" />
      <path d={mapa.calles} stroke="#141e34" strokeWidth="1" />
      <path d={mapa.avenidas} stroke="#22304f" strokeWidth="1.6" />

      {mapa.rutas.map((ruta) => (
        <g key={ruta}>
          <path d={ruta} stroke="#4fb4ee" strokeWidth={grosor * 3} opacity="0.35" filter={`url(#${filtro})`} strokeLinejoin="round" />
          <path d={ruta} stroke="#4fb4ee" strokeWidth={grosor} strokeLinejoin="round" />
        </g>
      ))}

      {mapa.centros.map((c) => (
        <g key={`${c.x}-${c.y}`}>
          <rect x={c.x - 7} y={c.y - 7} width="14" height="14" fill="#05080f" stroke="#f4f5f7" strokeWidth="1.5" />
          {c.nombre && (
            <text x={c.x + 14} y={c.y - 10} fill="#f4f5f7" fontSize={letra} letterSpacing="1" className="font-mono">
              {c.nombre}
            </text>
          )}
        </g>
      ))}

      {/* Las unidades. Cada una viaja por su ruta, ida y vuelta. La duración
          sale del largo de la ruta, para que todas vayan a un paso parecido. */}
      {mapa.unidades.map((u, i) => {
        const color = u.alerta ? '#f5a524' : '#4fb4ee';
        const anchoRotulo = (u.nombre.length + u.estado.length + 3) * letra * 0.64 + 16;
        return (
          <g
            key={i}
            className="mapa-unidad"
            style={{
              offsetPath: `path("${u.ruta}")`,
              offsetDistance: `${u.arranque * 100}%`,
              animationDuration: `${Math.round(u.largo / (u.alerta ? 9 : 16))}s`,
              animationDelay: `-${Math.round((u.arranque * u.largo) / 16)}s`,
            }}
          >
            <circle r={radio * 2.4} fill={color} opacity="0.18" />
            <circle r={radio} fill={color} stroke="#05080f" strokeWidth="1.5" />
            {u.nombre && (
              <>
                <path d="M6 -6L20 -22" stroke={color} strokeWidth="1" />
                <rect x="20" y="-40" width={anchoRotulo} height="20" fill="#05080f" stroke={color} strokeWidth="1" />
                <text x="28" y="-26.5" fontSize={letra} letterSpacing="0.8" className="font-mono">
                  <tspan fill="#f4f5f7">{u.nombre}</tspan>
                  <tspan fill={color}> · {u.estado}</tspan>
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
