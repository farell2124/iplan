import React from 'react';
import logoKakotel from '../images/icon-kakotel.png';
import infoKakotel from '../images/info-kakotel.png'; // Import de la nouvelle image

function Kakotel() {
  return (
    <div className="page-kakotel">
      {/* ============================================
          BANNIÈRE DE PAGE AVEC LOGO
          ============================================ */}
      <section className="page-banner kakotel-banner">
        <div className="container">
          <img src={logoKakotel} alt="Kakotel" className="banner-logo" />
          <h1>KAKOTEL</h1>
          <p>Opérateur de télécommunications - "Le guichet unique de vos projets IT au Cameroun"</p>
        </div>
      </section>

      {/* ============================================
          SECTION PRÉSENTATION AVEC IMAGE INFO
          ============================================ */}
      <section className="section-presentation">
        <div className="container">
          <div className="presentation-grid">
            {/* Colonne gauche : Texte */}
            <div className="presentation-text">
              <h2>Présentation</h2>
              <p>
                Kakotel est l'opérateur de télécommunications du Groupe iPLANS. 
                Nous proposons des solutions de communication fiables et 
                innovantes pour les particuliers et les entreprises.
              </p>
              <p>
                <strong>Nos atouts :</strong>
              </p>
              <ul>
                <li>✅ Première licence voix du programme "Cameroon Digital 2020"</li>
                <li>✅ Partenariat technologique avec World Telecom Labs (WTL)</li>
                <li>✅ Présence au Cameroun et aux États-Unis</li>
              </ul>
            </div>

            {/* Colonne droite : Image info-kakotel */}
            <div className="presentation-image">
              <img 
                src={infoKakotel} 
                alt="Kakotel - Votre réseau de confiance" 
                className="presentation-logo" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION SERVICES
          ============================================ */}
      <section className="section-services">
        <div className="container">
          <h2>Nos Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📞</div>
              <h3>Appels locaux & internationaux</h3>
              <p>
                Communication vocale de qualité vers le Cameroun et 
                l'international à des tarifs compétitifs.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">💬</div>
              <h3>SMS Bulk & A2P</h3>
              <p>
                Envoi de SMS en masse pour vos campagnes marketing 
                et notifications applicatives (A2P).
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">*️⃣</div>
              <h3>USSD *001#</h3>
              <p>
                Service accessible sur tous les téléphones (smartphones 
                et téléphones basiques) pour vos transactions.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔒</div>
              <h3>VPN Entreprise</h3>
              <p>
                Réseaux privés sécurisés pour vos organisations, 
                garantissant la confidentialité de vos données.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>Services à Valeur Ajoutée (SVA)</h3>
              <p>
                Solutions innovantes pour enrichir votre expérience 
                de communication et de divertissement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION CONTACT KAKOTEL
          ============================================ */}
      <section className="section-contact-kakotel">
        <div className="container">
          <h2>Contactez Kakotel</h2>
          <div className="contact-info-grid">
            <div className="contact-info-item">
              <span>📞</span>
              <p><strong>Téléphone :</strong> +237 233 47 28 66</p>
            </div>
            <div className="contact-info-item">
              <span>📱</span>
              <p><strong>SMS / WhatsApp :</strong> 8511 / 835</p>
            </div>
            <div className="contact-info-item">
              <span>✉️</span>
              <p><strong>Email :</strong> info@kakotel.com</p>
            </div>
            <div className="contact-info-item">
              <span>📍</span>
              <p><strong>Adresse :</strong> Bonamoussadi, Rue SGBC, Douala</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Kakotel;