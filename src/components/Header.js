import React from 'react';
import { Link } from 'react-router-dom';
import logoIplans from '../images/logo-iplans.png';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <img src={logoIplans} alt="iPLANS Groupe" className="logo-img" />
          </Link>
          <span className="logo-text"></span>
        </div>

        {/* Menu de navigation */}
        <nav className="nav-menu">
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
            <li><Link to="/kakotel">Kakotel</Link></li>
            <li><Link to="/iplans">Iplans</Link></li>
            <li><Link to="/perfectpay">PerfectPay</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* Bouton Contact rapide avec icône */}
        <div className="header-contact">
          <a href="tel:+237233472866" className="phone-link">
            <i className="fas fa-phone-alt"></i> +237 233 47 28 66
          </a>
        </div>
      </div>

      {/* Slogan sous le menu */}
      <div className="header-slogan">
        <p>"Le guichet unique de vos projets IT au Cameroun"</p>
      </div>
    </header>
  );
}

export default Header;