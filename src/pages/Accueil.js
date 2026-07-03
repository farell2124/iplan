import React from 'react';
import Hero from '../components/Hero';
import logoKakotel from '../images/icon-kakotel.png';
import logoIplans from '../images/icon-iplans.png';
import logoPerfectPay from '../images/icon-perfectpay.png';

function Accueil() {
  return (
    <div className="page-accueil">
      <Hero />

      {/* ===== SECTION STATISTIQUES ===== */}
      <section className="section-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">2017</span>
              <span className="stat-label">Fondation</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">8+</span>
              <span className="stat-label">Ans d'expérience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Pôles d'expertise</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2</span>
              <span className="stat-label">Pays</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION À PROPOS ===== */}
      <section className="section-about">
        <div className="container">
          <h2>À propos du Groupe iPLANS</h2>
          <p>
            Présent au Cameroun et aux États-Unis, le Groupe iPLANS développe 
            et déploie des solutions technologiques innovantes pour les entreprises, 
            les institutions éducatives et les organisations.
          </p>
          <p className="about-mission">
            <i className="fas fa-quote-left"></i> 
            Ensemble bâtissons un monde meilleur 
            <i className="fas fa-quote-right"></i>
          </p>
        </div>
      </section>

      {/* ===== SECTION 3 FILIALES ===== */}
      <section className="section-pillars">
        <div className="container">
          <h2>Nos Filiales</h2>
          <div className="pillars-grid">
            {/* Kakotel */}
            <div className="pillar-card kakotel">
              <img src={logoKakotel} alt="Kakotel" className="pillar-logo" />
              <h3>Kakotel</h3>
              <p>Opérateur de télécommunications</p>
              <ul>
                <li><i className="fas fa-check-circle"></i> Appels locaux & internationaux</li>
                <li><i className="fas fa-check-circle"></i> SMS Bulk & A2P</li>
                <li><i className="fas fa-check-circle"></i> USSD *001#</li>
                <li><i className="fas fa-check-circle"></i> VPN Entreprise</li>
              </ul>
              <a href="/kakotel" className="btn-card">En savoir plus <i className="fas fa-arrow-right"></i></a>
            </div>

            {/* Iplans */}
            <div className="pillar-card iplans">
              <img src={logoIplans} alt="Iplans" className="pillar-logo" />
              <h3>Iplans</h3>
              <p>Éditeur de logiciels & solutions IT</p>
              <ul>
                <li><i className="fas fa-check-circle"></i> Iplans ERP</li>
                <li><i className="fas fa-check-circle"></i> Iplans Education</li>
                <li><i className="fas fa-check-circle"></i> Développement Web & Mobile</li>
                <li><i className="fas fa-check-circle"></i> Cybersécurité & IA</li>
              </ul>
              <a href="/iplans" className="btn-card">En savoir plus <i className="fas fa-arrow-right"></i></a>
            </div>

            {/* PerfectPay */}
            <div className="pillar-card perfectpay">
              <img src={logoPerfectPay} alt="PerfectPay" className="pillar-logo" />
              <h3>PerfectPay</h3>
              <p>Solution Mobile Money & Fintech</p>
              <ul>
                <li><i className="fas fa-check-circle"></i> PerfectPay Client</li>
                <li><i className="fas fa-check-circle"></i> PerfectPay Agent</li>
                <li><i className="fas fa-check-circle"></i> PerfectPay Merchant</li>
                <li><i className="fas fa-check-circle"></i> API & Terminaux</li>
              </ul>
              <a href="/perfectpay" className="btn-card">En savoir plus <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Accueil;