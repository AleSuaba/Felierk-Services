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
              Brindar servicios tecnológicos, técnicos y administrativos que optimicen procesos,
              mediante soluciones funcionales, atención personalizada y seguimiento continuo.
            </p>
          </div>

          {/* LÍNEA DIVISORA */}
          <div className="about-divider"></div>

          {/* VISIÓN */}
          <div className="about-block">
            <h3>Visión</h3>
            <p>
              Ser una empresa reconocida por ofrecer soluciones tecnológicas, técnicas y administrativas
              confiables, con acompañamiento constante, mejorando y manteniendo procesos de forma eficiente.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;