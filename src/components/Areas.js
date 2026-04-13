import React from 'react';
import './Areas.css';
import logo from '../img/logo2.png';

function Areas() {
  const topValues = [
    {
      title: 'Compromiso',
      text: 'Damos seguimiento a cada servicio hasta asegurar su correcto funcionamiento.'
    },
    {
      title: 'Innovación',
      text: 'Nos actualizamos constantemente para ofrecer soluciones tecnológicas modernas y eficientes.'
    },
    {
      title: 'Responsabilidad',
      text: 'Cumplimos en tiempo, forma y con resultados claros.'
    },
    {
      title: 'Atención al cliente',
      text: 'Acompañamos antes, durante y después del servicio.'
    }
  ];

  const bottomValues = [
    {
      title: 'Eficiencia',
      text: 'Optimizamos procesos para ahorrar tiempo y reducir errores.'
    },
    {
      title: 'Solución práctica',
      text: 'Ofrecemos respuestas claras, funcionales y aplicables.'
    },
    {
      title: 'Confianza',
      text: 'Trabajamos con transparencia y comunicación constante.'
    }
  ];

  return (
    <section className="areas-section" id="values">
      <div className="areas-container">
        <div className="areas-top reveal reveal-1">
          <span className="areas-eyebrow">Nuestros valores</span>
          <h2 className="areas-title">Principios que respaldan cada servicio</h2>
          <p className="areas-intro">
            Valores que guían nuestra forma de trabajar y fortalecen cada solución que entregamos.
          </p>
        </div>

        <div className="areas-logo-wrap reveal reveal-2">
          <img src={logo} alt="FELIERK Services" className="areas-logo" />
        </div>

        <div className="areas-values-grid top-row">
          {topValues.map((item, index) => (
            <article className={`area-item reveal reveal-${index + 3}`} key={index}>
              <span className="area-item-line"></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="areas-values-grid bottom-row">
          {bottomValues.map((item, index) => (
            <article className={`area-item reveal reveal-${index + 7}`} key={index}>
              <span className="area-item-line"></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Areas;