import React from 'react';
import ReactDOM from 'react-dom/client';
import malta from './data/malta.json';
import PlantillaDestino from './plantilladestino';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PlantillaDestino lugar={malta[0]} pais="Malta" />
  </React.StrictMode>
);
