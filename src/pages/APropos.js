import React from 'react';
import logoIplans from '../images/logo-iplans.png';
import siegeIplans from '../images/siege-iplans.png';

function APropos() {
  return (
    <div className="page-a-propos">
      {/* ============================================
          BANNIÈRE DE PAGE AVEC LOGO
          ============================================ */}
      <section className="page-banner">
        <div className="container">
          <img src={logoIplans} alt="iPLANS Groupe" className="banner-logo" />
          <h1>À propos du Groupe iPLANS</h1>
          <p>"Ensemble bâtissons un monde meilleur"</p>
        </div>
      </section>

      {/* ============================================
          SECTION HISTOIRE AVEC IMAGE DU SIÈGE
          ============================================ */}
      <section className="section-histoire">
        <div className="container">
          <div className="histoire-grid">
            {/* Colonne gauche : Texte */}
            <div className="histoire-text">
              <h2>Notre Histoire</h2>
              <p>
                Le Groupe iPLANS est né de la vision d'offrir aux entreprises 
                et aux institutions camerounaises des solutions technologiques 
                innovantes et adaptées à leurs besoins.
              </p>
              <p>
                Présent au Cameroun et aux États-Unis, iPLANS développe et 
                déploie des solutions IT de bout en bout, couvrant tous les 
                aspects de la transformation numérique.
              </p>
              <p>
                <strong>Dates clés :</strong>
              </p>
              <ul className="dates-cles">
                <li>📅 Création du Groupe iPLANS</li>
                <li>📅 Obtention de la première licence voix du programme "Cameroon Digital 2020"</li>
                <li>📅 Lancement de PerfectPay (Mobile Money interopérable)</li>
                <li>📅 Création de iPLANS America (USA) et PerfectPay America Inc</li>
                <li>📅 Participation au Salon FrancoTech 2024 à Paris</li>
              </ul>
            </div>

            {/* Colonne droite : Logo + Image du siège */}
            <div className="histoire-image">
              {/* LOGO IMMENSE ET CENTRÉ */}
              <img src={logoIplans} alt="iPLANS Groupe" className="about-logo" />

              {/* Image du siège social */}
              <img src={siegeIplans} alt="Siège social iPLANS" className="siege-image" />
              <p className="siege-caption">📍 Siège social - Bonamoussadi, Rue SGBC, Douala - Cameroun</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION PHILOSOPHIE
          ============================================ */}
      <section className="section-philosophie">
        <div className="container">
          <h2>Notre Philosophie</h2>
          <div className="philosophie-content">
            <blockquote>
              "Ensemble bâtissons un monde meilleur"
            </blockquote>
            <p>
              Cette devise guide chacune de nos actions. Nous croyons que la 
              technologie doit être au service du développement humain et 
              social. C'est pourquoi nous innovons constamment pour proposer 
              des solutions qui améliorent la vie des gens.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION PRÉSENCE GÉOGRAPHIQUE
          ============================================ */}
      <section className="section-presence">
        <div className="container">
          <h2>Notre Présence</h2>
          <div className="presence-grid">
            <div className="presence-card">
              <div className="presence-flag">🇨🇲</div>
              <h3>Cameroun</h3>
              <p><strong>Siège social</strong></p>
              <p>Bonamoussadi, Rue SGBC</p>
              <p>Douala</p>
              <p>📞 +237 233 47 28 66</p>
              <p>📱 SMS : 8511 / 835</p>
            </div>
            <div className="presence-card">
              <div className="presence-flag">🇺🇸</div>
              <h3>États-Unis</h3>
              <p><strong>iPLANS America</strong></p>
              <p>Gaithersburg, Maryland 20877</p>
              <p>📞 +1 (202) 873 6219</p>
              <p>✉️ info@perfectpayamerica.us</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION ÉQUIPE DIRIGEANTE
          ============================================ */}
      <section className="section-equipe">
        <div className="container">
          <h2>Notre Équipe Dirigeante</h2>
          <div className="equipe-grid">
            <div className="membre-card">
              <div className="membre-photo">👤</div>
              <h3>Joseph Kamgue Takougang</h3>
              <p className="membre-fonction">Président Directeur Général</p>
              <p className="membre-bio">
                Entrepreneur visionnaire, Joseph a fondé le Groupe iPLANS 
                avec la mission de faire du Cameroun un hub technologique 
                de référence en Afrique.
              </p>
            </div>
            <div className="membre-card">
              <div className="membre-photo">👤</div>
              <h3>Équipe de Direction</h3>
              <p className="membre-fonction">Directeurs et Managers</p>
              <p className="membre-bio">
                Une équipe de professionnels expérimentés en télécommunications, 
                développement logiciel, fintech et intelligence artificielle.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default APropos;