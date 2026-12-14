import { useState } from 'react';
import { useImmer } from 'use-immer';
import baleares from './data/baleares.json';
import japon from './data/japon.json';
import malta from './data/malta.json';

function Viajes() {
  const [listaViajes, updateListaViajes] = useImmer([
    { nombre: baleares[0].Nombre, url: '/baleares.html', favorito: false },
    { nombre: japon[0].Nombre, url: '/japon.html', favorito: false },
    { nombre: malta[0].Nombre, url: '/malta.html', favorito: false },
  ]);

  const [soloFavoritos, setSoloFavoritos] = useState(false);

  function alternarFavorito(url) {
    updateListaViajes((draft) => {
      const destino = draft.find((v) => v.url === url);
      if (destino) {
        destino.favorito = !destino.favorito;
      }
    });
  }
  const viajesMostrados = soloFavoritos
    ? listaViajes.filter((v) => v.favorito)
    : listaViajes;

  return (
    <section className="seccion-viajes">
      <div className="seccion-cabecera">
        <h2 className="titulo-seccion">Viajes</h2>

        <button
          type="button"
          className="boton-filtro"
          onClick={() => setSoloFavoritos(!soloFavoritos)}
        >
          {soloFavoritos ? 'Ver todos' : 'Solo favoritos ★'}
        </button>
      </div>

      <div className="grid-viajes">
        {viajesMostrados.map((viaje) => (
          <div className="tarjeta-viaje" key={viaje.url}>
            <div className="viaje-cabecera">
              <h3 className="viaje-nombre">{viaje.nombre}</h3>
              <button
                type="button"
                className="boton-favorito"
                onClick={() => alternarFavorito(viaje.url)}
                title="Marcar como favorito"
              >
                {viaje.favorito ? '★' : '☆'}
              </button>
            </div>

            <a className="viaje-link" href={viaje.url}>
              Ver destino
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Viajes;
