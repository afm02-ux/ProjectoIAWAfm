import './data/especies.json'
function Especies() {
  return (
    <section className="seccion-viajes">
      <h2 className="titulo-seccion">Especies y Galería</h2>
      
      <div className="grid-viajes">
        <div className="tarjeta-viaje">
          <h3 className="viaje-nombre">Galería de especies encontradas</h3>
          <a className="viaje-link" href="/especies.html">
            Acceder 
          </a>
        </div>
      </div>
    </section>
  );
}

export default Especies;