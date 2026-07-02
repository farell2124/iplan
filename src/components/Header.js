import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/logo-iplans.png'; // À remplacer par votre logo

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="iPLANS Groupe" className="logo-img" />
          </Link>
          <span className="logo-text">iPLANS</span>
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

        {/* Bouton Contact rapide */}
        <div className="header-contact">
          <a href="tel:+237233472866" className="phone-link">
            📞 +237 233 47 28 66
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