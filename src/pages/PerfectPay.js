import React from 'react';
import logoPerfectPay from '../images/icon-perfectpay.png';

function PerfectPay() {
  return (
    <div className="page-perfectpay">
      {/* Bannière de page */}
      <section className="page-banner perfectpay-banner">
        <div className="container">
          <img src={logoPerfectPay} alt="PerfectPay" className="banner-logo" />
          <h1>PERFECTPAY</h1>
          <p>Solution Mobile Money & Fintech - Transactions financières pour tous</p>
        </div>
      </section>

      {/* Section Présentation */}
      <section className="section-presentation">
        <div className="container">
          <h2>Présentation</h2>
          <p>
            PerfectPay est la solution Mobile Money et Fintech du Groupe iPLANS. 
            Elle permet d'effectuer des transactions financières depuis n'importe 
            quel téléphone (smartphone ou basique via USSD *001#), en interopérabilité 
            avec MTN MoMo, Orange Money et les banques partenaires.
          </p>
          <div className="perfectpay-highlights">
            <div className="highlight-item">📱 USSD *001#</div>
            <div className="highlight-item">🔗 Interopérabilité</div>
            <div className="highlight-item">🌍 Cameroun & USA</div>
          </div>
        </div>
      </section>

      {/* Section Profils */}
      <section className="section-profiles">
        <div className="container">
          <h2>Nos Profils Utilisateurs</h2>
          <div className="profiles-grid">
            <div className="profile-card">
              <div className="profile-icon">👤</div>
              <h3>PerfectPay Client</h3>
              <p>L'utilisateur final</p>
              <ul>
                <li>Wallet mobile - Transferts P2P</li>
                <li>Paiements marchands</li>
                <li>Ouverture de compte & KYC</li>
                <li>Paiement QR / NFC</li>
                <li>Solde & historique 24h/24</li>
              </ul>
            </div>
            <div className="profile-card">
              <div className="profile-icon">🧑‍💼</div>
              <h3>PerfectPay Agent</h3>
              <p>Le distributeur terrain</p>
              <ul>
                <li>Cash-in / Cash-out</li>
                <li>Gestion du float</li>
                <li>Commissions journalières</li>
                <li>Géolocalisation</li>
              </ul>
            </div>
            <div className="profile-card">
              <div className="profile-icon">🏪</div>
              <h3>PerfectPay Merchant</h3>
              <p>Le commerçant</p>
              <ul>
                <li>Paiements QR / NFC / lien</li>
                <li>Dashboard ventes</li>
                <li>Réconciliation automatique</li>
                <li>API e-commerce</li>
              </ul>
            </div>
            <div className="profile-card">
              <div className="profile-icon">🤝</div>
              <h3>PerfectPay Partner</h3>
              <p>Le partenaire B2B</p>
              <ul>
                <li>API REST sécurisée</li>
                <li>Webhooks temps réel</li>
                <li>Corridors remittance</li>
                <li>Sandbox & documentation</li>
              </ul>
            </div>
            <div className="profile-card">
              <div className="profile-icon">🏢</div>
              <h3>PerfectPay Enterprise</h3>
              <p>L'entreprise</p>
              <ul>
                <li>Salaires en masse (bulk)</li>
                <li>Multi-comptes / entités</li>
                <li>Rapports d'audit</li>
                <li>Conformité COBAC/BEAC</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section Solutions */}
      <section className="section-solutions-pp">
        <div className="container">
          <h2>Nos Solutions</h2>
          <div className="solutions-pp-grid">
            <div className="solution-pp-card">
              <h3>💳 Terminaux de paiement & PoS</h3>
              <p>Telpo TPS900 - POS Android 4G/WiFi/BLE</p>
              <ul>
                <li>Multi-moyens (EMV, NFC/Contactless)</li>
                <li>Gestion TMS (Supervision, mise à jour)</li>
                <li>Impression intégrée (58mm)</li>
              </ul>
            </div>
            <div className="solution-pp-card">
              <h3>💳 Cartes Bancaires</h3>
              <p>Émission et gestion de cartes</p>
              <ul>
                <li>Cartes prépayées</li>
                <li>Cartes virtuelles</li>
                <li>Cartes de débit</li>
                <li>Conformité EMV (Visa/Mastercard)</li>
              </ul>
            </div>
            <div className="solution-pp-card">
              <h3>📱 QR Code</h3>
              <p>Paiement sans contact</p>
              <ul>
                <li>QR statique (fixe par marchand)</li>
                <li>QR dynamique (généré par montant)</li>
                <li>Multi-canaux (App mobile, USSD)</li>
                <li>Rapports temps réel</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section PerfectPay America */}
      <section className="section-pp-america">
        <div className="container">
          <h2>🇺🇸 PerfectPay America Inc</h2>
          <p>
            Basée à Gaithersburg, Maryland, PerfectPay America Inc étend 
            les services Mobile Money et Fintech sur le marché nord-américain, 
            avec un focus sur les transferts internationaux (remittance) 
            entre les États-Unis et l'Afrique.
          </p>
          <div className="contact-pp-america">
            <p>📞 +1 (202) 873 6219</p>
            <p>✉️ info@perfectpayamerica.us</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PerfectPay;