import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Colonne 1 : Logo et description */}
        <div className="footer-col">
          <h3>iPLANS</h3>
          <p>"Le guichet unique de vos projets IT au Cameroun"</p>
          <div className="footer-social">
            <a href="https://www.facebook.com/iPLANSsa" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://www.instagram.com/iplansamerica" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.linkedin.com/company/iplans/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>

        {/* Colonne 2 : Filiales */}
        <div className="footer-col">
          <h4>Filiales</h4>
          <ul>
            <li><Link to="/kakotel">Kakotel</Link></li>
            <li><Link to="/iplans">Iplans</Link></li>
            <li><Link to="/perfectpay">PerfectPay</Link></li>
          </ul>
        </div>

        {/* Colonne 3 : Coordonnées */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p><i className="fas fa-map-marker-alt"></i> Douala, Bonamoussadi, Rue SGBC</p>
          <p><i className="fas fa-map-marker-alt"></i> Gaithersburg MD 20877, USA</p>
          <p><i className="fas fa-phone"></i> +237 233 47 28 66</p>
          <p><i className="fas fa-sms"></i> SMS : 8511 / 835</p>
        </div>

        {/* Colonne 4 : Liens légaux */}
        <div className="footer-col">
          <h4>Informations</h4>
          <ul>
            <li><Link to="/mentions-legales">Mentions légales</Link></li>
            <li><Link to="/confidentialite">Politique de confidentialité</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Groupe iPLANS - Tous droits réservés</p>
      </div>
    </footer>
  );
}

export default Footer;