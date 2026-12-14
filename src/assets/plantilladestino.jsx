import ubicacionesData from './data/ubicaciones.json';
import './App.css';

function PlantillaDestino({ lugar, pais }) {
  const puntosBuceo = ubicacionesData.ubicaciones_buceo.filter(
    (punto) => punto.pais.toLowerCase() === pais.toLowerCase()
  );

  return (
    <div className="contenedor-destino">
      <a className="viaje-link" href="/index.html"> Volver a Viajes</a>

      <article className="tarjeta-detalle">
        <h1 className="detalle-titulo">{lugar.Nombre}</h1>
        <span className="tarjeta-nivel">Nivel: {lugar.Nivel}</span>

        <p className="detalle-texto">{lugar.Descripcion}</p>

        <h3 className="detalle-subtitulo">Recomendación</h3>
        <p className="detalle-texto">{lugar["Recomendación"]}</p>

        <h3 className="detalle-subtitulo">Centros recomendados</h3>
        <p className="detalle-texto">{lugar["Centros r"]}</p>
      </article>

      <section className="seccion-puntos">
        <h2 className="titulo-seccion">Puntos de buceo en {pais}</h2>
        <div className="grid-puntos">
          {puntosBuceo.map((punto) => (
            <article className="tarjeta-punto" key={punto.id}>
              <img
                className="punto-imagen"
                src={`/img/${punto.imagen}`}
                alt={punto.nombre}
              />
              <div className="punto-contenido">
                <h3 className="punto-nombre">{punto.nombre}</h3>
                <p className="punto-dato"><strong>Zona:</strong> {punto.zona}</p>
                <p className="punto-dato"><strong>Tipo:</strong> {punto.tipo}</p>
                <span className="punto-profundidad">
                  Prof. máx: {punto.profundidad_maxima_m} m
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default PlantillaDestino;
