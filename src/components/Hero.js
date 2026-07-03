import React from 'react';
import { Link } from 'react-router-dom';
import logoKakotel from '../images/icon-kakotel.png';
import logoIplans from '../images/icon-iplans.png';
import logoPerfectPay from '../images/icon-perfectpay.png';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="highlight">Le guichet unique</span> de vos projets IT au Cameroun
        </h1>
        <p className="hero-subtitle">
          Présent au Cameroun et aux États-Unis, le Groupe iPLANS connecte les entreprises 
          avec des solutions innovantes en télécommunications, logiciels et fintech.
        </p>
        <div className="hero-buttons">
          <Link to="/iplans" className="btn btn-primary">
            Découvrir nos solutions <i className="fas fa-arrow-right"></i>
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            <i className="fas fa-envelope"></i> Nous contacter
          </Link>
        </div>

        {/* 3 piliers avec logos */}
        <div className="hero-pillars">
          <div className="pillar-item">
            <img src={logoKakotel} alt="Kakotel" className="pillar-logo" />
            <h3>Kakotel</h3>
            <p>Télécoms</p>
          </div>
          <div className="pillar-item">
            <img src={logoIplans} alt="Iplans" className="pillar-logo" />
            <h3>Iplans</h3>
            <p>Logiciels & IT</p>
          </div>
          <div className="pillar-item">
            <img src={logoPerfectPay} alt="PerfectPay" className="pillar-logo" />
            <h3>PerfectPay</h3>
            <p>Fintech</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;