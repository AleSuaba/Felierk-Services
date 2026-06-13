import React, { useState, useEffect } from 'react';
import './Header.css';
import logo from '../img/1.png';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="header">
      <div className="header-container">

        {/* LOGO IMAGEN */}
        <a href="#hero" className="logo-container" onClick={closeMenu}>
          <img src={logo} alt="FELIERK Services" className="logo-image" />
        </a>

        {/* NAV */}
        <nav className="nav">
  <a href="#hero">Inicio</a>
  <a href="#about">Nosotros</a>
  <a href="#services">Servicios</a>
  <a href="#opiniones">Opiniones</a>
  <a href="#areas">Valores</a>
  
  <a href="#contact">Contacto</a>
</nav>

        {/* ACCIONES */}
        <div className="header-actions">
          <a href="#contact" className="header-btn">
            Cotizar
          </a>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* MENÚ MOBILE */}
      <div className={`mobile-menu ${menuOpen ? 'show' : ''}`}>
  <a href="#hero" onClick={closeMenu}>Inicio</a>
  <a href="#about" onClick={closeMenu}>Nosotros</a>
  <a href="#services" onClick={closeMenu}>Servicios</a>
  <a href="#opiniones" onClick={closeMenu}>Opiniones</a>
  <a href="#areas" onClick={closeMenu}>Valores</a>
  
  <a href="#contact" onClick={closeMenu}>Contacto</a>
        <a href="#contact" className="mobile-btn" onClick={closeMenu}>
          Cotizar
        </a>
      </div>
    </header>
  );
}

export default Header;