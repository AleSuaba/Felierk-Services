import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <span className="about-eyebrow">SOBRE NOSOTROS</span>

        <div className="about-content">

          {/* MISIÓN */}
          <div className="about-block">
            <h3>Misión</h3>
            <p>
              Soluciones tecnológicas, técnicas y administrativas orientadas al fortalecimiento de la operación,
               la optimización de recursos y la mejora continua de los procesos, con enfoque en eficiencia, control y 
               desempeño organizacional.
            </p>
          </div>

          {/* LÍNEA DIVISORA */}
          <div className="about-divider"></div>

          {/* VISIÓN */}
          <div className="about-block">
            <h3>Visión</h3>
            <p>
              Referente en soluciones tecnológicas, técnicas y administrativas de alto valor, 
              con enfoque en eficiencia operativa, optimización de procesos, control, innovación y mejora continua.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;