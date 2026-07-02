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
        </div>

        {/* Colonne 2 : Liens rapides */}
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
          <p>📍 Douala, Bonamoussadi, Rue SGBC</p>
          <p>📍 Gaithersburg MD 20877, USA</p>
          <p>📞 +237 233 47 28 66</p>
          <p>📱 SMS : 8511 / 835</p>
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