import React from 'react';
import logoIplans from '../images/icon-iplans.png';

function Iplans() {
  return (
    <div className="page-iplans">
      {/* ===== BANNIÈRE ===== */}
      <section className="page-banner iplans-banner">
        <div className="container">
          <img src={logoIplans} alt="Iplans" className="banner-logo" />
          <h1>IPLANS</h1>
          <p>Éditeur de logiciels et solutions IT - "Le guichet unique de vos projets IT au Cameroun"</p>
        </div>
      </section>

      {/* ===== PRÉSENTATION ===== */}
      <section className="section-presentation">
        <div className="container">
          <h2>Présentation</h2>
          <p>
            Iplans est la branche logiciels et solutions IT du Groupe iPLANS. 
            Nous développons et déployons des solutions technologiques 
            innovantes pour les entreprises, les institutions éducatives 
            et les organisations.
          </p>
        </div>
      </section>

      {/* ===== SOLUTIONS ===== */}
      <section className="section-solutions">
        <div className="container">
          <h2>Nos Solutions</h2>
          
          <div className="solution-block">
            <h3><i className="fas fa-laptop"></i> Iplans ERP</h3>
            <p>Progiciel de gestion intégré pour piloter toutes vos activités</p>
            <div className="solution-features">
              <span><i className="fas fa-check"></i> Gestion financière</span>
              <span><i className="fas fa-check"></i> RH & Paie</span>
              <span><i className="fas fa-check"></i> Reporting & BI</span>
            </div>
          </div>

          <div className="solution-block">
            <h3><i className="fas fa-school"></i> Iplans Education</h3>
            <p>Plateforme digitale pour la gestion des établissements scolaires</p>
            <div className="solution-features">
              <span><i className="fas fa-check"></i> Gestion académique</span>
              <span><i className="fas fa-check"></i> Communication parents</span>
              <span><i className="fas fa-check"></i> Portail élève & parent</span>
            </div>
          </div>

          <div className="solution-block">
            <h3><i className="fas fa-code"></i> Développement Mobile & Web</h3>
            <p>Conception et développement d'applications sur mesure</p>
            <div className="solution-features">
              <span><i className="fas fa-check"></i> Analyse & Conception</span>
              <span><i className="fas fa-check"></i> Android, iOS, Web</span>
              <span><i className="fas fa-check"></i> Déploiement & Support</span>
            </div>
          </div>

          <div className="solution-block">
            <h3><i className="fas fa-shield-alt"></i> Cybersécurité</h3>
            <p>Protection des systèmes, réseaux et données contre les cybermenaces</p>
            <div className="solution-features">
              <span><i className="fas fa-check"></i> Audit de Sécurité</span>
              <span><i className="fas fa-check"></i> Protection des Données</span>
              <span><i className="fas fa-check"></i> SOC & Monitoring</span>
            </div>
          </div>

          <div className="solution-block">
            <h3><i className="fas fa-server"></i> Équipements IT</h3>
            <p>Fourniture et intégration d'équipements IT et réseaux</p>
            <div className="solution-features">
              <span><i className="fas fa-check"></i> Matériels informatiques</span>
              <span><i className="fas fa-check"></i> Équipements réseaux</span>
              <span><i className="fas fa-check"></i> Maintenance & Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== IA ===== */}
      <section className="section-ia">
        <div className="container">
          <h2><i className="fas fa-brain"></i> Solutions Intelligence Artificielle</h2>
          <div className="ia-grid">
            <div className="ia-item"><i className="fas fa-robot"></i> Chatbot IA 24/7</div>
            <div className="ia-item"><i className="fas fa-envelope"></i> Email Automation</div>
            <div className="ia-item"><i className="fas fa-pen-fancy"></i> Content Generation</div>
            <div className="ia-item"><i className="fas fa-file-alt"></i> Data Extraction (OCR)</div>
            <div className="ia-item"><i className="fas fa-users"></i> AI Lead Management</div>
            <div className="ia-item"><i className="fas fa-chart-line"></i> Automatic Reporting</div>
            <div className="ia-item"><i className="fas fa-user-tie"></i> AI HR Assistant</div>
            <div className="ia-item"><i className="fas fa-briefcase"></i> Business AI Agent</div>
            <div className="ia-item"><i className="fas fa-chart-pie"></i> AI Dashboard</div>
            <div className="ia-item"><i className="fas fa-chalkboard-teacher"></i> AI Corporate Training</div>
          </div>
        </div>
      </section>

      {/* ===== FORMATIONS ===== */}
      <section className="section-formations">
        <div className="container">
          <h2><i className="fas fa-graduation-cap"></i> Formation & Cours en Ligne</h2>
          <div className="formations-grid">
            <div className="formation-card">
              <i className="fas fa-code"></i>
              <h3>Dev Web & Mobile</h3>
              <p>React, Node.js, Flutter, React Native</p>
            </div>
            <div className="formation-card">
              <i className="fas fa-chart-simple"></i>
              <h3>Marketing Digital</h3>
              <p>SEO, réseaux sociaux, campagnes digitales</p>
            </div>
            <div className="formation-card">
              <i className="fas fa-certificate"></i>
              <h3>Certifications</h3>
              <p>Programmes reconnus et diplômes officiels</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Iplans;