import React from 'react';
import logoIplans from '../images/icon-iplans.png'

function Iplans() {
  return (
    <div className="page-iplans">
      {/* Bannière de page */}
      <section className="page-banner iplans-banner">
        <div className="container">
          <img src={logoIplans} alt="Iplans" className="banner-logo" />
          <h1>IPLANS</h1>
          <p>Éditeur de logiciels et solutions IT - "Le guichet unique de vos projets IT au Cameroun"</p>
        </div>
      </section>

      {/* Section Présentation */}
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

      {/* Section Solutions */}
      <section className="section-solutions">
        <div className="container">
          <h2>Nos Solutions</h2>
          
          {/* ERP */}
          <div className="solution-block">
            <img src={logoIplans} alt="Iplans" className="banner-logo" />
            <h3>Iplans ERP</h3>
            <p>Progiciel de gestion intégré pour piloter toutes vos activités</p>
            <div className="solution-features">
              <span>Gestion financière (Comptabilité, Trésorerie, Facturation)</span>
              <span>RH & Paie (Gestion des employés, congés, bulletins)</span>
              <span>Reporting & BI (Tableaux de bord temps réel, KPIs)</span>
            </div>
          </div>

          {/* Education */}
          <div className="solution-block">
            <h3>🏫 Iplans Education</h3>
            <p>Plateforme digitale pour la gestion des établissements scolaires</p>
            <div className="solution-features">
              <span>Gestion académique (Inscriptions, notes, bulletins, EDT)</span>
              <span>Communication (Notifications parents, messagerie interne)</span>
              <span>Portail Élève & Parent (Suivi en ligne des résultats)</span>
            </div>
          </div>

          {/* Dev Mobile & Web */}
          <div className="solution-block">
            <h3>📱 Développement Mobile & Web</h3>
            <p>Conception et développement d'applications sur mesure</p>
            <div className="solution-features">
              <span>Analyse & Conception (Étude des besoins, architecture, UX/UI)</span>
              <span>Développement (Android, iOS, Web - React, Django)</span>
              <span>Déploiement & Support (Production, maintenance, évolution)</span>
            </div>
          </div>

          {/* Cybersécurité */}
          <div className="solution-block">
            <h3>🛡️ Cybersécurité</h3>
            <p>Protection des systèmes, réseaux et données contre les cybermenaces</p>
            <div className="solution-features">
              <span>Audit de Sécurité (Évaluation des vulnérabilités)</span>
              <span>Protection des Données (Chiffrement, DLP, conformité RGPD)</span>
              <span>SOC & Monitoring (Surveillance 24/7 et réponse aux incidents)</span>
            </div>
          </div>

          {/* Équipements */}
          <div className="solution-block">
            <h3>💻 Équipements IT</h3>
            <p>Fourniture et intégration d'équipements IT et réseaux</p>
            <div className="solution-features">
              <span>Matériels informatiques (Serveurs, postes de travail, périphériques)</span>
              <span>Équipements réseaux (Switches, routeurs, points d'accès WiFi)</span>
              <span>Maintenance & Support (Assistance technique, contrats)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section IA */}
      <section className="section-ia">
        <div className="container">
          <h2>🤖 Solutions Intelligence Artificielle</h2>
          <div className="ia-grid">
            <div className="ia-item">Chatbot IA 24/7 (n8n + Claude API + WhatsApp)</div>
            <div className="ia-item">Email Automation (Triage, auto-réponses)</div>
            <div className="ia-item">Content Generation (Posts, newsletters)</div>
            <div className="ia-item">Data Extraction (OCR pour PDFs et factures)</div>
            <div className="ia-item">AI Lead Management (Qualification automatique)</div>
            <div className="ia-item">Automatic Reporting (Rapports enrichis par IA)</div>
            <div className="ia-item">AI HR Assistant (Tri de CV, onboarding)</div>
            <div className="ia-item">Business AI Agent (Banque, Santé, Agri, Immobilier)</div>
            <div className="ia-item">AI Dashboard (Visualisation temps réel)</div>
            <div className="ia-item">AI Corporate Training (Ateliers pratiques)</div>
          </div>
        </div>
      </section>

      {/* Section Formations */}
      <section className="section-formations">
        <div className="container">
          <h2>🎓 Formation & Cours en Ligne</h2>
          <div className="formations-grid">
            <div className="formation-card">
              <h3>Dev Web & Mobile</h3>
              <p>React, Node.js, Flutter, React Native</p>
            </div>
            <div className="formation-card">
              <h3>Marketing Digital</h3>
              <p>SEO, réseaux sociaux, campagnes digitales</p>
            </div>
            <div className="formation-card">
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