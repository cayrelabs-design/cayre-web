/**
 * El mapa de operación: una ciudad vista desde arriba, con una red logística
 * encima. Es la imagen central del sitio (la portada y el proyecto de
 * logística).
 *
 * Acá solo se hace la cuenta: de unas pocas opciones sale la geometría, como
 * texto listo para un SVG. No hay nada al azar de verdad: la misma semilla da
 * siempre el mismo mapa, así que se arma una vez, al publicar, y viaja ya
 * dibujado. El visitante no espera ni un cálculo.
 *
 * Es una ILUSTRACIÓN. No representa la red de ningún cliente.
 */

export type OpcionesDeMapa = {
  ancho: number;
  alto: number;
  semilla: number;
  /** Lado de una manzana, en píxeles. */
  paso: number;
  /** Inclinación de la trama, en grados. */
  giro: number;
  /** Dónde cae el centro de la trama, de 0 a 1. */
  centroX: number;
  centroY?: number;
  /** Desde qué x se dibuja. Lo que queda a la izquierda lo tapa el texto. */
  desdeX?: number;
  /** Cada ruta: el punto de partida (en manzanas desde el centro) y sus tramos. */
  rutas: [number, number][][];
  /** Centros de distribución: [ruta, punto de la ruta, nombre]. */
  centros: [number, number, string][];
  /** Unidades: [ruta, nombre, estado, con alerta, a qué altura de la ruta arranca (0 a 1)]. */
  unidades: [number, string, string, boolean, number][];
};

export type Mapa = {
  manzanas: string;
  calles: string;
  avenidas: string;
  rutas: string[];
  centros: { x: number; y: number; nombre: string }[];
  unidades: { ruta: string; nombre: string; estado: string; alerta: boolean; arranque: number; largo: number }[];
};

function azar(semilla: number) {
  let estado = semilla;
  return () => {
    estado = (estado * 1664525 + 1013904223) % 4294967296;
    return estado / 4294967296;
  };
}

const n = (v: number) => v.toFixed(1);

export function armarMapa(o: OpcionesDeMapa): Mapa {
  const r = azar(o.semilla);
  const giro = (o.giro * Math.PI) / 180;
  const cx = o.ancho * o.centroX;
  const cy = o.alto * (o.centroY ?? 0.5);
  const lado = Math.ceil((o.ancho + o.alto) / o.paso);
  const desdeX = o.desdeX ?? -Infinity;

  /** De una esquina de la trama (columna, fila) a un punto del dibujo. */
  const P = (i: number, j: number): [number, number] => {
    const x = (i - lado / 2) * o.paso;
    const y = (j - lado / 2) * o.paso;
    return [cx + x * Math.cos(giro) - y * Math.sin(giro), cy + x * Math.sin(giro) + y * Math.cos(giro)];
  };
  const aLaVista = ([x, y]: [number, number]) =>
    x > desdeX - o.paso && x < o.ancho + o.paso && y > -o.paso && y < o.alto + o.paso;

  // Manzanas: todas en un solo trazo, para que el dibujo sea un puñado de
  // elementos y no dos mil.
  let manzanas = '';
  const margen = 0.16;
  for (let i = 0; i < lado; i++) {
    for (let j = 0; j < lado; j++) {
      const sale = r() <= 0.58;
      if (!sale || !aLaVista(P(i + 0.5, j + 0.5))) continue;
      const [a, b, c, d] = [
        P(i + margen, j + margen),
        P(i + 1 - margen, j + margen),
        P(i + 1 - margen, j + 1 - margen),
        P(i + margen, j + 1 - margen),
      ];
      manzanas += `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}L${n(c[0])} ${n(c[1])}L${n(d[0])} ${n(d[1])}Z`;
    }
  }

  let calles = '';
  let avenidas = '';
  for (let k = 0; k <= lado; k++) {
    const tramos = [
      [P(k, 0), P(k, lado)],
      [P(0, k), P(lado, k)],
    ];
    for (const [a, b] of tramos) {
      const trazo = `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
      if (k % 5 === 0) avenidas += trazo;
      else calles += trazo;
    }
  }

  // Rutas: caminos en escalera, de esquina en esquina.
  const centro = Math.round(lado / 2);
  const puntos = o.rutas.map((pasos) => {
    let i = centro + pasos[0][0];
    let j = centro + pasos[0][1];
    const camino = [P(i, j)];
    for (const [di, dj] of pasos.slice(1)) {
      i += di;
      j += dj;
      camino.push(P(i, j));
    }
    return camino;
  });
  const rutas = puntos.map((camino) => 'M' + camino.map(([x, y]) => `${n(x)} ${n(y)}`).join('L'));
  const largos = puntos.map((camino) =>
    camino.slice(1).reduce((suma, p, k) => suma + Math.hypot(p[0] - camino[k][0], p[1] - camino[k][1]), 0),
  );

  return {
    manzanas,
    calles,
    avenidas,
    rutas,
    centros: o.centros.map(([ruta, punto, nombre]) => ({ x: puntos[ruta][punto][0], y: puntos[ruta][punto][1], nombre })),
    unidades: o.unidades.map(([ruta, nombre, estado, alerta, arranque]) => ({
      ruta: rutas[ruta],
      nombre,
      estado,
      alerta,
      arranque,
      largo: largos[ruta],
    })),
  };
}
