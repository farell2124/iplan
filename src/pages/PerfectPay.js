import React from 'react';
import logoPerfectPay from '../images/icon-perfectpay.png';

function PerfectPay() {
  return (
    <div className="page-perfectpay">
      {/* ===== BANNIÈRE ===== */}
      <section className="page-banner perfectpay-banner">
        <div className="container">
          <img src={logoPerfectPay} alt="PerfectPay" className="banner-logo" />
          <h1>PERFECTPAY</h1>
          <p>Solution Mobile Money & Fintech - Transactions financières pour tous</p>
        </div>
      </section>

      {/* ===== PRÉSENTATION ===== */}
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
            <div className="highlight-item"><i className="fas fa-mobile-alt"></i> USSD *001#</div>
            <div className="highlight-item"><i className="fas fa-arrows-alt-h"></i> Interopérabilité</div>
            <div className="highlight-item"><i className="fas fa-globe-africa"></i> Cameroun & USA</div>
          </div>
        </div>
      </section>

      {/* ===== PROFILS ===== */}
      <section className="section-profiles">
        <div className="container">
          <h2>Nos Profils Utilisateurs</h2>
          <div className="profiles-grid">
            <div className="profile-card">
              <i className="fas fa-user profile-icon"></i>
              <h3>PerfectPay Client</h3>
              <p>L'utilisateur final</p>
              <ul>
                <li><i className="fas fa-check"></i> Wallet mobile - Transferts P2P</li>
                <li><i className="fas fa-check"></i> Paiements marchands</li>
                <li><i className="fas fa-check"></i> Ouverture de compte & KYC</li>
                <li><i className="fas fa-check"></i> Paiement QR / NFC</li>
              </ul>
            </div>
            <div className="profile-card">
              <i className="fas fa-user-tie profile-icon"></i>
              <h3>PerfectPay Agent</h3>
              <p>Le distributeur terrain</p>
              <ul>
                <li><i className="fas fa-check"></i> Cash-in / Cash-out</li>
                <li><i className="fas fa-check"></i> Gestion du float</li>
                <li><i className="fas fa-check"></i> Commissions journalières</li>
                <li><i className="fas fa-check"></i> Géolocalisation</li>
              </ul>
            </div>
            <div className="profile-card">
              <i className="fas fa-store profile-icon"></i>
              <h3>PerfectPay Merchant</h3>
              <p>Le commerçant</p>
              <ul>
                <li><i className="fas fa-check"></i> Paiements QR / NFC / lien</li>
                <li><i className="fas fa-check"></i> Dashboard ventes</li>
                <li><i className="fas fa-check"></i> Réconciliation automatique</li>
                <li><i className="fas fa-check"></i> API e-commerce</li>
              </ul>
            </div>
            <div className="profile-card">
              <i className="fas fa-handshake profile-icon"></i>
              <h3>PerfectPay Partner</h3>
              <p>Le partenaire B2B</p>
              <ul>
                <li><i className="fas fa-check"></i> API REST sécurisée</li>
                <li><i className="fas fa-check"></i> Webhooks temps réel</li>
                <li><i className="fas fa-check"></i> Corridors remittance</li>
                <li><i className="fas fa-check"></i> Sandbox & documentation</li>
              </ul>
            </div>
            <div className="profile-card">
              <i className="fas fa-building profile-icon"></i>
              <h3>PerfectPay Enterprise</h3>
              <p>L'entreprise</p>
              <ul>
                <li><i className="fas fa-check"></i> Salaires en masse (bulk)</li>
                <li><i className="fas fa-check"></i> Multi-comptes / entités</li>
                <li><i className="fas fa-check"></i> Rapports d'audit</li>
                <li><i className="fas fa-check"></i> Conformité COBAC/BEAC</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SOLUTIONS ===== */}
      <section className="section-solutions-pp">
        <div className="container">
          <h2>Nos Solutions</h2>
          <div className="solutions-pp-grid">
            <div className="solution-pp-card">
              <i className="fas fa-credit-card solution-pp-icon"></i>
              <h3>Terminaux de paiement & PoS</h3>
              <p>Telpo TPS900 - POS Android 4G/WiFi/BLE</p>
              <ul>
                <li><i className="fas fa-check"></i> Multi-moyens (EMV, NFC/Contactless)</li>
                <li><i className="fas fa-check"></i> Gestion TMS</li>
                <li><i className="fas fa-check"></i> Impression intégrée (58mm)</li>
              </ul>
            </div>
            <div className="solution-pp-card">
              <i className="fas fa-credit-card solution-pp-icon"></i>
              <h3>Cartes Bancaires</h3>
              <p>Émission et gestion de cartes</p>
              <ul>
                <li><i className="fas fa-check"></i> Cartes prépayées</li>
                <li><i className="fas fa-check"></i> Cartes virtuelles</li>
                <li><i className="fas fa-check"></i> Conformité EMV (Visa/Mastercard)</li>
              </ul>
            </div>
            <div className="solution-pp-card">
              <i className="fas fa-qrcode solution-pp-icon"></i>
              <h3>QR Code</h3>
              <p>Paiement sans contact</p>
              <ul>
                <li><i className="fas fa-check"></i> QR statique (fixe par marchand)</li>
                <li><i className="fas fa-check"></i> QR dynamique (généré par montant)</li>
                <li><i className="fas fa-check"></i> Multi-canaux (App mobile, USSD)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PERFECTPAY AMERICA ===== */}
      <section className="section-pp-america">
        <div className="container">
          <h2><i className="fas fa-flag-usa"></i> PerfectPay America Inc</h2>
          <p>
            Basée à Gaithersburg, Maryland, PerfectPay America Inc étend 
            les services Mobile Money et Fintech sur le marché nord-américain, 
            avec un focus sur les transferts internationaux (remittance) 
            entre les États-Unis et l'Afrique.
          </p>
          <div className="contact-pp-america">
            <p><i className="fas fa-phone"></i> +1 (202) 873 6219</p>
            <p><i className="fas fa-envelope"></i> info@perfectpayamerica.us</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PerfectPay;