import React from 'react';
import ReactDOM from 'react-dom/client';
import japon from './data/japon.json';
import PlantillaDestino from './plantilladestino';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PlantillaDestino lugar={japon[0]} pais="Japón" />
  </React.StrictMode>
);
