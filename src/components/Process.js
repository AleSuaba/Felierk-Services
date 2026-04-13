import React from 'react';
import './Process.css';

function Process() {
  return (
    <section className="process">
      <div className="process-container">
        <h2>Cómo trabajamos</h2>

        <div className="process-grid">
          <div className="process-step">
            <span>01</span>
            <h3>Escuchamos tu necesidad</h3>
            <p>Analizamos lo que necesitas y el alcance del servicio.</p>
          </div>

          <div className="process-step">
            <span>02</span>
            <h3>Proponemos la solución</h3>
            <p>Definimos la opción más adecuada para resolver tu requerimiento.</p>
          </div>

          <div className="process-step">
            <span>03</span>
            <h3>Implementamos</h3>
            <p>Realizamos el servicio con organización, atención y seguimiento.</p>
          </div>

          <div className="process-step">
            <span>04</span>
            <h3>Damos soporte</h3>
            <p>Te acompañamos con atención posterior y ajustes cuando se requiera.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;