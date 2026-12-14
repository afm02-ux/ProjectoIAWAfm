import React from 'react';
import ReactDOM from 'react-dom/client';
import especiesData from './data/especies.json';
import './App.css';

function PlantillaEspecies() {
  const listaEspecies = especiesData.especies_marinas;

  return (
    <div className="contenedor-especies">
      <a className="viaje-link" href="/index.html"> Volver al inicio</a>

      <header className="especies-header">
        <h1 className="detalle-titulo">Especies y Galería Marina</h1>
        <p className="detalle-texto">
          Registro fotográfico y ficha técnica de la fauna marina encontrada en mis inmersiones.
        </p>
      </header>

      <div className="grid-puntos">
        {listaEspecies.map((especie) => (
          <article className="tarjeta-punto" key={especie.id}>
            <img
              className="punto-imagen"
              src={`/img/${especie.imagen}`}
              alt={especie.nombre_comun}
            />
            <div className="punto-contenido">
              <h3 className="punto-nombre">{especie.nombre_comun}</h3>
              <p className="especie-cientifico">{especie.nombre_cientifico}</p>

              <span className="especie-tipo">{especie.tipo}</span>

              <p className="punto-dato">
                <strong>Hábitat:</strong> {especie.habitat}
              </p>
              <p className="punto-dato">
                <strong>Dieta:</strong> {especie.dieta}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PlantillaEspecies />
  </React.StrictMode>
);
