import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoIplans from '../images/logo-iplans.png';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* ===== LOGO ===== */}
        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            <img src={logoIplans} alt="iPLANS Groupe" className="logo-img" />
          </Link>
          <span className="logo-text"></span>
        </div>

        {/* ===== BOUTON HAMBURGER ===== */}
        <div className="hamburger-wrapper">
          <button 
            className={`hamburger ${isOpen ? 'active' : ''}`} 
            onClick={toggleMenu}
            aria-label="Menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>

        {/* ===== MENU DESKTOP (visible uniquement sur grand écran) ===== */}
        <nav className="desktop-menu">
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
            <li><Link to="/kakotel">Kakotel</Link></li>
            <li><Link to="/iplans">Iplans</Link></li>
            <li><Link to="/perfectpay">PerfectPay</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* ===== TELEPHONE DESKTOP ===== */}
        <div className="header-contact desktop-only">
          <a href="tel:+237233472866" className="phone-link">
            <i className="fas fa-phone-alt"></i> +237 233 47 28 66
          </a>
        </div>
      </div>

      {/* ===== OVERLAY (fond sombre) ===== */}
      <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`} onClick={closeMenu}></div>

      {/* ===== MENU MOBILE (coulissant) ===== */}
      <nav className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul>
          <li><Link to="/" onClick={closeMenu}>Accueil</Link></li>
          <li><Link to="/a-propos" onClick={closeMenu}>À propos</Link></li>
          <li><Link to="/kakotel" onClick={closeMenu}>Kakotel</Link></li>
          <li><Link to="/iplans" onClick={closeMenu}>Iplans</Link></li>
          <li><Link to="/perfectpay" onClick={closeMenu}>PerfectPay</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        </ul>
        <div className="mobile-contact">
          <a href="tel:+237233472866" className="mobile-phone">
            <i className="fas fa-phone-alt"></i> +237 233 47 28 66
          </a>
        </div>
      </nav>

      {/* ===== SLOGAN ===== */}
      <div className="header-slogan">
        <p>"Le guichet unique de vos projets IT au Cameroun"</p>
      </div>
    </header>
  );
}

export default Header;