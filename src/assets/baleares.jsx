import React from 'react';
import ReactDOM from 'react-dom/client';
import baleares from './data/baleares.json';
import PlantillaDestino from './plantilladestino';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PlantillaDestino lugar={baleares[0]} pais="España" />
  </React.StrictMode>
);
