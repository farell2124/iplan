import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Formulaire envoyé ! (Fonctionnalité à connecter)');
    console.log('Données du formulaire :', formData);
  };

  return (
    <div className="page-contact">
      {/* ===== BANNIÈRE DE PAGE ===== */}
      <section className="page-banner contact-banner">
        <div className="container">
          <h1>📞 Contactez-nous</h1>
          <p>Nous sommes là pour répondre à toutes vos questions</p>
        </div>
      </section>

      {/* ===== SECTION CONTACT PRINCIPALE ===== */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-wrapper">

            {/* ============================================
                COLONNE GAUCHE - INFOS + FORMULAIRE
                ============================================ */}
            <div className="contact-left">

              {/* Bloc Coordonnées */}
              <div className="contact-card">
                <h2>📍 Nos coordonnées</h2>
                <div className="contact-info-grid">
                  <div className="info-item">
                    <span className="info-icon">🇨🇲</span>
                    <div>
                      <h4>Cameroun</h4>
                      <p>Bonamoussadi, Rue SGBC, Douala</p>
                      <p>📞 +237 233 47 28 66</p>
                      <p>📱 SMS : 8511 / 835</p>
                      <p>✉️ info@kakotel.com</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">🇺🇸</span>
                    <div>
                      <h4>États-Unis</h4>
                      <p>Gaithersburg MD 20877</p>
                      <p>📞 +1 (202) 873 6219</p>
                      <p>✉️ info@perfectpayamerica.us</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">📞</span>
                    <div>
                      <h4>PerfectTalk</h4>
                      <p>📞 8512</p>
                      <p>📱 SMS : 8512</p>
                      <p>✉️ sales@iplans.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bloc Formulaire */}
              <div className="contact-card form-card">
                <h2>✉️ Envoyez-nous un message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="nom">Nom complet *</label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        placeholder="Votre nom"
                        value={formData.nom}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="votre@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="telephone">Téléphone</label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        placeholder="+237 6XX XX XX XX"
                        value={formData.telephone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="sujet">Sujet *</label>
                      <select
                        id="sujet"
                        name="sujet"
                        value={formData.sujet}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choisissez un sujet</option>
                        <option value="kakotel">Kakotel - Télécommunications</option>
                        <option value="iplans">Iplans - Logiciels & IT</option>
                        <option value="perfectpay">PerfectPay - Fintech</option>
                        <option value="perfecttalk">PerfectTalk - Communication</option>
                        <option value="autre">Autre demande</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Décrivez votre demande..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-submit">
                    📤 Envoyer le message
                  </button>
                </form>
              </div>
            </div>

            {/* ============================================
                COLONNE DROITE - CARTE + RÉSEAUX SOCIAUX
                ============================================ */}
            <div className="contact-right">

              {/* Bloc Carte */}
              <div className="contact-card map-card">
                <h2>📍 Notre localisation</h2>
                <p className="map-address">Bonamoussadi, Rue SGBC, Douala - Cameroun</p>
                <div className="map-wrapper">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.975809583123!2d9.7042671!3d4.0510583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x106112d5f2a4c6d1%3A0x6d9d2c1af3b3f3f1!2sBonamoussadi%2C%20Douala%2C%20Cameroun!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                    className="map-iframe"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation iPLANS Douala"
                  ></iframe>
                </div>
                <div className="map-actions">
                  <a 
                    href="https://www.google.com/maps/dir//Bonamoussadi,+Douala,+Cameroun" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-map"
                  >
                    🗺️ Ouvrir dans Google Maps
                  </a>
                  <a 
                    href="https://www.google.com/maps/place/Bonamoussadi,+Douala,+Cameroun" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-map btn-map-secondary"
                  >
                    📍 Voir en plein écran
                  </a>
                </div>
              </div>

              {/* Bloc Réseaux sociaux */}
              <div className="contact-card social-card">
                <h2>🌐 Suivez-nous</h2>
                <div className="social-links">
                  <a 
                    href="https://www.facebook.com/iPLANSsa" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link facebook"
                  >
                    <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </a>
                  <a 
                    href="https://www.instagram.com/iplansamerica?igsh=Y3VoMzFwMDhhMXdw" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link instagram"
                  >
                    <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                    Instagram
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/iplans/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link linkedin"
                  >
                    <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </div>
                <p className="social-cta">Rejoignez-nous et restez connectés !</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;