import React from 'react';
import Hero from '../components/Hero';

// Import des logos
import logoKakotel from '../images/icon-kakotel.png';
import logoIplans from '../images/icon-iplans.png';
import logoPerfectPay from '../images/icon-perfectpay.png';

function Accueil() {
  return (
    <div className="page-accueil">
      <Hero />
      
      <section className="section-about">
        <div className="container">
          <h2>À propos du Groupe iPLANS</h2>
          <p>
            Présent au Cameroun et aux États-Unis, le Groupe iPLANS développe 
            et déploie des solutions technologiques innovantes pour les entreprises, 
            les institutions éducatives et les organisations.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Pôles d'expertise</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2</span>
              <span className="stat-label">Pays</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1</span>
              <span className="stat-label">Équipe dédiée</span>
            </div>
          </div>
        </div>
      </section>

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
                <li>✅ Appels locaux & internationaux</li>
                <li>✅ SMS Bulk & A2P</li>
                <li>✅ USSD *001#</li>
                <li>✅ VPN Entreprise</li>
              </ul>
              <a href="/kakotel" className="btn-card">En savoir plus →</a>
            </div>

            {/* Iplans */}
            <div className="pillar-card iplans">
              <img src={logoIplans} alt="Iplans" className="pillar-logo" />
              <h3>Iplans</h3>
              <p>Éditeur de logiciels & solutions IT</p>
              <ul>
                <li>✅ Iplans ERP</li>
                <li>✅ Iplans Education</li>
                <li>✅ Développement Web & Mobile</li>
                <li>✅ Cybersécurité & IA</li>
              </ul>
              <a href="/iplans" className="btn-card">En savoir plus →</a>
            </div>

            {/* PerfectPay */}
            <div className="pillar-card perfectpay">
              <img src={logoPerfectPay} alt="PerfectPay" className="pillar-logo" />
              <h3>PerfectPay</h3>
              <p>Solution Mobile Money & Fintech</p>
              <ul>
                <li>✅ PerfectPay Client</li>
                <li>✅ PerfectPay Agent</li>
                <li>✅ PerfectPay Merchant</li>
                <li>✅ API & Terminaux</li>
              </ul>
              <a href="/perfectpay" className="btn-card">En savoir plus →</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Accueil;