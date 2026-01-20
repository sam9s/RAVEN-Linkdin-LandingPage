import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section grid-pattern">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-label mokoto-text">RAPID AUTOMATION VIRTUAL ENGINEERS</div>
          
          <h1 className="display-huge hero-headline">
            The Future of Business is <span className="mokoto-text brand-text">Autonomous.</span>
          </h1>
          
          <h2 className="display-huge hero-headline">
            We Build the Engines That <span className="brand-text">Power It.</span>
          </h2>
          
          <div className="accent-line"></div>
          
          <p className="body-large hero-description">
            <span className="mokoto-text brand-text">R.A.V.E.N. Multiverse</span> is an automation engineering studio building explainable, modular AI agents that triage, inspect, price, and communicate.
          </p>
          
          <div className="hero-cta-group">
            <a href="mailto:raven@ravensolutions.us" className="btn-primary">
              Book a Discovery Call
              <ArrowRight size={20} />
            </a>
            <a href="https://www.linkedin.com/company/raven-multiverse" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Follow on LinkedIn
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-grid-box box-1"></div>
          <div className="floating-grid-box box-2"></div>
          <div className="floating-grid-box box-3"></div>
          <div className="hero-circuit-pattern"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;