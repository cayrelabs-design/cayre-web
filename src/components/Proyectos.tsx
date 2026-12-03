import { proyectos, type Proyecto } from '@/content/sitio';
import { MapaOperacion } from './MapaOperacion';

/**
 * Los proyectos.
 *
 * Cada uno lleva su dibujo, siempre con la misma mirada: la operación vista
 * desde arriba. Son ilustraciones hechas en código, no fotos ni capturas, y no
 * representan los datos de ningún cliente.
 *
 * Sin cartel de avance: es un sitio comercial y cada proyecto se cuenta como
 * una solución (decisión del dueño, 2/12/2026).
 *
 * Cada uno es una ficha oscura sobre el azul, como las pantallas de las
 * escenas de más arriba. En pantalla ancha la fila entra inclinada y se
 * endereza a medida que se baja (CSS atado al scroll).
 */

/** Un ecosistema: la plataforma central y todo lo que se le conecta. */
function DibujoEcosistema() {
  return (
    <svg viewBox="0 0 418 296" fill="none" aria-hidden className="absolute inset-0 h-full w-full">
      <path
        d="M209 148 L84 70 M209 148 L334 70 M209 148 L74 226 M209 148 L344 226 M209 148 L209 40 M209 148 L209 258"
        stroke="#22304f"
      />
      <path d="M209 148 L84 70 M209 148 L344 226 M209 148 L209 40" stroke="#4fb4ee" strokeWidth="1.6" />
      <rect x="161" y="124" width="96" height="48" fill="#0a1222" stroke="#f4f5f7" strokeWidth="1.2" />
      <g fill="#f4f5f7" fontSize="9" letterSpacing="1" textAnchor="middle" className="font-mono">
        <text x="209" y="145">PLATAFORMA</text>
        <text x="209" y="158">CENTRAL</text>
      </g>
      <g fill="#0a1222" stroke="#5d6b8a">
        <rect x="34" y="52" width="100" height="34" />
        <rect x="284" y="52" width="100" height="34" />
        <rect x="24" y="210" width="100" height="34" />
        <rect x="294" y="210" width="100" height="34" />
        <rect x="159" y="18" width="100" height="34" />
        <rect x="159" y="244" width="100" height="34" />
      </g>
      <g fill="#c7cede" fontSize="8.5" letterSpacing="0.8" textAnchor="middle" className="font-mono">
        <text x="84" y="73">TIENDA ONLINE</text>
        <text x="334" y="73">SUCURSALES</text>
        <text x="74" y="231">ADMINISTRACIÓN</text>
        <text x="344" y="231">AGENTES DE IA</text>
        <text x="209" y="39">CLIENTES</text>
        <text x="209" y="265">LOGÍSTICA</text>
      </g>
      {/* Los datos que viajan por las conexiones activas. */}
      <g fill="#4fb4ee">
        <circle r="3.5" className="mapa-unidad" style={{ offsetPath: 'path("M209 148 L84 70")', animationDuration: '5s' }} />
        <circle r="3.5" className="mapa-unidad" style={{ offsetPath: 'path("M209 148 L344 226")', animationDuration: '6s', animationDelay: '-2s' }} />
        <circle r="3.5" className="mapa-unidad" style={{ offsetPath: 'path("M209 40 L209 148")', animationDuration: '4s', animationDelay: '-1s' }} />
      </g>
    </svg>
  );
}

/** Un depósito desde el techo: las estanterías, el recorrido del dron y lo que detecta. */
function DibujoDeposito() {
  const estantes = [34, 84, 134, 184, 234];
  const divisiones = [69, 104, 139, 174, 209, 244, 279, 314, 349];
  const recorrido = 'M20 72 H398 V122 H20 V172 H398 V222 H20';

  return (
    <svg viewBox="0 0 418 296" fill="none" aria-hidden className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="calor">
          <stop offset="0" stopColor="#ff5a36" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#f5a524" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f5a524" stopOpacity="0" />
        </radialGradient>
      </defs>
      {estantes.map((y) => (
        <g key={y}>
          <rect x="34" y={y} width="350" height="26" fill="#0c1528" stroke="#22304f" />
          <path d={divisiones.map((x) => `M${x} ${y}V${y + 26}`).join('')} stroke="#22304f" />
        </g>
      ))}
      <circle cx="262" cy="97" r="38" fill="url(#calor)" className="respirar" />
      <circle cx="121" cy="197" r="24" fill="url(#calor)" opacity="0.75" />
      <path d={recorrido} stroke="#4fb4ee" strokeWidth="1.4" strokeDasharray="5 5" />
      {/* El dron recorre los pasillos, ida y vuelta. */}
      <g
        className="mapa-unidad"
        stroke="#f4f5f7"
        strokeWidth="1.3"
        style={{ offsetPath: `path("${recorrido}")`, animationDuration: '26s' }}
      >
        <circle r="5" fill="#05080f" />
        <path d="M-11 -11 L-4 -4 M11 -11 L4 -4 M-11 11 L-4 4 M11 11 L4 4" />
        <circle cx="-12" cy="-12" r="4" />
        <circle cx="12" cy="-12" r="4" />
        <circle cx="-12" cy="12" r="4" />
        <circle cx="12" cy="12" r="4" />
      </g>
      <path d="M262 97 L318 70" stroke="#f5a524" />
      <rect x="318" y="60" width="92" height="20" fill="#05080f" stroke="#f5a524" />
      <text x="364" y="73.5" textAnchor="middle" fill="#f5a524" fontSize="8" letterSpacing="0.8" className="font-mono">
        ANOMALÍA TÉRMICA
      </text>
      <text x="34" y="282" fill="#5d6b8a" fontSize="8" letterSpacing="0.8" className="font-mono">
        VISTA CENITAL · RECORRIDO AUTÓNOMO
      </text>
    </svg>
  );
}

function Dibujo({ clave }: { clave: Proyecto['clave'] }) {
  if (clave === 'logistica') return <MapaOperacion variante="ficha" className="absolute inset-0 h-full w-full" />;
  if (clave === 'ecosistema') return <DibujoEcosistema />;
  return <DibujoDeposito />;
}

// El orden en que se muestran. Ninguno es "el" producto de Valtus: son tres
// ejemplos de lo que se hace a medida, y el más amplio va primero.
const ORDEN: Proyecto['clave'][] = ['ecosistema', 'deposito', 'logistica'];

export function Proyectos() {
  return (
    <section id="proyectos" className="azul azul-seccion py-20 lg:py-32">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20" data-revelar>
          <div>
            <p className="rotulo">{proyectos.etiqueta}</p>
            <h2 className="titular-1 desliza mt-5">{proyectos.titulo}</h2>
          </div>
          <p className="max-w-[30rem] text-lectura leading-relaxed text-texto-2 lg:pb-3">{proyectos.texto}</p>
        </div>

        <ul className="panorama mt-12 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {ORDEN.map((clave) => proyectos.lista.find((p) => p.clave === clave)!).map((p) => (
            <li key={p.clave} className="ficha-medida" data-revelar>
              <div className="ficha-medida-dibujo relative aspect-[418/296] overflow-hidden">
                <Dibujo clave={p.clave} />
              </div>
              <div className="p-7 lg:p-9">
                <p className="text-chico font-semibold text-marca-2">{p.sector}</p>
                <h3 className="mt-2 text-[1.75rem] leading-[1.08] font-semibold tracking-[-0.035em]">{p.titulo}</h3>
                <p className="mt-3 text-base leading-normal text-texto-2">{p.texto}</p>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
