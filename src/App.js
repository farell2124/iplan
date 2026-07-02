import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Composants
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Accueil from './pages/Accueil';
import APropos from './pages/APropos';
import Kakotel from './pages/Kakotel';
import Iplans from './pages/Iplans';
import PerfectPay from './pages/PerfectPay';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/kakotel" element={<Kakotel />} />
            <Route path="/iplans" element={<Iplans />} />
            <Route path="/perfectpay" element={<PerfectPay />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;