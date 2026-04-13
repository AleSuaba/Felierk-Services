import React from 'react';
import './Hero.css';
import heroVideo from '../img/VideoCabeza.mp4';

function Hero() {
  return (
    <section className="hero" id="hero">

      {/* VIDEO */}
      <div className="hero-video-container">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* DEGRADADO */}
        <div className="hero-video-fade"></div>
      </div>

      {/* CONTENIDO */}
      <div className="hero-content">
        <div className="hero-content-inner">

          <h1 className="hero-title animate-fade-up">
            Tecnología, control y eficiencia que impulsa tu negocio.
          </h1>

          <p className="hero-text animate-fade-up delay-1">
            En FELIERK Services brindamos servicios tecnológicos, técnicos y administrativos
            que optimizan procesos mediante soluciones funcionales, atención personalizada
            y seguimiento continuo.
          </p>

          <div className="hero-buttons animate-fade-up delay-2">
            <a href="#services" className="btn-primary">
              Conocer servicios
            </a>

            <a href="#contact" className="btn-secondary">
              Solicitar información
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Hero;