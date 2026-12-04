import { Icono } from './Icono';
import { type ClaveDePantalla, PANTALLAS } from './MuroDeSoluciones';
import { RecorridoObservador } from './RecorridoObservador';

/**
 * El recorrido: lo que incluye un servicio, contado de a una cosa por vez.
 *
 * En pantalla ancha, a la derecha queda fija una escena azul con una pantalla
 * del sistema, y a la izquierda pasan los tramos. Al llegar cada tramo al
 * centro, la pantalla cambia por la que le corresponde y los demás tramos se
 * apagan: el que lee nunca tiene más de una idea adelante.
 *
 * En el teléfono no hay nada fijo: cada tramo lleva su pantalla arriba.
 *
 * Todo el contenido se arma en el servidor. Lo único que corre en el
 * navegador es el observador que dice qué tramo está en el centro. Si no
 * corre, se lee todo igual y queda la primera pantalla.
 */

export type Tramo = {
  nombre: string;
  texto: string;
  puntos: string[];
  pantalla: ClaveDePantalla;
};

export function Recorrido({ lista }: { lista: Tramo[] }) {
  const total = String(lista.length).padStart(2, '0');

  return (
    <div className="recorrido" data-activo="0">
      <RecorridoObservador />

      <ol className="recorrido-tramos">
        {lista.map((tramo, i) => {
          const Pantalla = PANTALLAS[tramo.pantalla];
          return (
            <li key={tramo.nombre} className="recorrido-tramo" data-i={i}>
              <div className="recorrido-movil degradado-azul" aria-hidden>
                <div>
                  <Pantalla />
                </div>
              </div>
              <p className="rotulo">
                {String(i + 1).padStart(2, '0')} / {total}
              </p>
              <h3 className="recorrido-nombre">{tramo.nombre}</h3>
              <p className="recorrido-texto">{tramo.texto}</p>
              <ul className="recorrido-puntos">
                {tramo.puntos.map((punto) => (
                  <li key={punto}>
                    <Icono nombre="check" />
                    {punto}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div className="recorrido-fijo degradado-azul" aria-hidden>
        {lista.map((tramo, i) => {
          const Pantalla = PANTALLAS[tramo.pantalla];
          return (
            <div key={tramo.nombre} className="recorrido-pantalla" data-i={i}>
              <div>
                <Pantalla />
              </div>
            </div>
          );
        })}
        {/* Por dónde va: una marca por tramo. */}
        <ol className="recorrido-marcas">
          {lista.map((tramo, i) => (
            <li key={tramo.nombre} data-i={i} />
          ))}
        </ol>
      </div>
    </div>
  );
}
