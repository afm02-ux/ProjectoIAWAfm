import { useState, useEffect } from 'react';
import pfpData from './data/pfp.json';
import Viajes from './viajes.jsx';
import Especies from './especies.jsx';
import './App.css';

function App() {
  const [pfp, setPfp] = useState([]);

  useEffect(() => {
    setPfp(pfpData);
  }, []);

  return (
    <div className="layout-principal">
      <aside className="columna-perfil">
        {pfp.map((perfil) => (
          <article className="tarjeta-diver" key={perfil.id}>
            <img
              className="tarjeta-imagen"
              src={perfil.image}
              alt={perfil.Nombre}
            />
            <div className="tarjeta-contenido">
              <h2 className="tarjeta-titulo">{perfil.Nombre}</h2>
              <span className="tarjeta-nivel">{perfil.Nivel}</span>
              <p className="tarjeta-descripcion">{perfil.Descripcion}</p>
            </div>
          </article>
        ))}
      </aside>
      <div className="columna-derecha">
        <Viajes />
        <Especies />
      </div>
    </div>
  );
}

export default App;
