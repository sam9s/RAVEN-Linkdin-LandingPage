import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import StrategyAudit from '../components/StrategyAudit';
import ProductionSolutions from '../components/ProductionSolutions';
import StrategicRD from '../components/StrategicRD';
import Founders from '../components/Founders';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Header />
      <Hero />
      <Philosophy />
      <StrategyAudit />
      <ProductionSolutions />
      <StrategicRD />
      <Founders />
      <Footer />
    </div>
  );
};

export default LandingPage;