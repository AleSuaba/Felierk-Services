import React, { useEffect, useState } from 'react';
import './Services.css';

import serviceImg1 from '../img/s1.png';
import serviceImg2 from '../img/s2.png';
import serviceImg3 from '../img/s3.png';

function Services() {
  const slides = [
    {
      title: 'Soluciones Tecnológicas',
      subtitle: [
        'Desarrollo de páginas web / sitios web',
        'Instalación de sistemas operativos',
        'Servicio técnico remoto'
      ],
      image: serviceImg1
    },
    {
      title: 'Automatización y Gestión',
      subtitle: [
        'Automatización de inventarios y puntos de venta',
        'Planeación y organización de procesos',
        'Diseño de presentaciones profesionales',
        'Sistema de tickets'
      ],
      image: serviceImg2
    },
    {
      title: 'Seguridad y Redes',
      subtitle: [
        'Instalación de cámaras de videovigilancia',
        'Configuración de accesos y control de usuarios',
        'Telefonía analógica e IP'
      ],
      image: serviceImg3
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2.2);
  const [activeCard, setActiveCard] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth <= 640) {
        setCardsPerView(1);
      } else if (window.innerWidth <= 1024) {
        setCardsPerView(1.35);
      } else {
        setCardsPerView(2.2);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);

    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(slides.length - Math.floor(cardsPerView), 0);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(0);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (maxIndex <= 0 || isInteracting) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      setActiveCard(null);
    }, 5000);

    return () => clearInterval(interval);
  }, [maxIndex, isInteracting]);

  const nextSlide = () => {
    if (maxIndex <= 0) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    setActiveCard(null);
  };

  const prevSlide = () => {
    if (maxIndex <= 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    setActiveCard(null);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setActiveCard(null);
  };

  const toggleCard = (index) => {
    setActiveCard((prev) => (prev === index ? null : index));
    setIsInteracting(true);
  };

  const handleCardMouseEnter = (index) => {
    setActiveCard(index);
    setIsInteracting(true);
  };

  const handleCardMouseLeave = () => {
    setActiveCard(null);
    setIsInteracting(false);
  };

  const handleCarouselMouseEnter = () => {
    setIsInteracting(true);
  };

  const handleCarouselMouseLeave = () => {
    setIsInteracting(false);
    setActiveCard(null);
  };

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-left">
          <span className="services-eyebrow">Nuestros servicios</span>

          <h2 className="services-title">
            Soluciones eficientes y de alta calidad.
          </h2>

          <p className="services-text">
            Servicios diseñados para mejorar la operación, el control y la imagen
            profesional de cada proyecto o negocio.
          </p>
        </div>

        <div
          className="services-right"
          onMouseEnter={handleCarouselMouseEnter}
          onMouseLeave={handleCarouselMouseLeave}
        >
          <button className="services-arrow left" onClick={prevSlide} aria-label="Anterior">
            ‹
          </button>

          <div className="services-carousel">
            <div
              className="services-track"
              style={{
                transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`
              }}
            >
              {slides.map((slide, index) => (
                <div
                  className="services-slide"
                  key={index}
                  style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                >
                  <article
                    className={`service-card ${activeCard === index ? 'is-open' : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                    onClick={() => toggleCard(index)}
                    onMouseEnter={() => handleCardMouseEnter(index)}
                    onMouseLeave={handleCardMouseLeave}
                  >
                    <div className="service-image-overlay"></div>
                    <div className="service-black-overlay"></div>

                    <div className="service-title-only">
                      <span className="service-hint">Descubre más</span>
                      <h3>{slide.title}</h3>
                    </div>

                    <div className="service-expanded-content">
                      <h3>{slide.title}</h3>

                      <ul className="service-list">
                        {slide.subtitle.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button className="services-arrow right" onClick={nextSlide} aria-label="Siguiente">
            ›
          </button>

          <div className="services-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                className={`services-dot ${currentIndex === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Ir al grupo ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;