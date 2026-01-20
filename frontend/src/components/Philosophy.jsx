import React from 'react';
import { Users, Zap, Shield } from 'lucide-react';
import './Philosophy.css';

const Philosophy = () => {
  return (
    <section id="philosophy" className="philosophy-section">
      <div className="philosophy-container">
        <div className="philosophy-header">
          <h2 className="display-large">Augmentation, Not Replacement.</h2>
          <div className="accent-line"></div>
        </div>
        
        <p className="body-large philosophy-intro">
          Our systems don't replace people—they make teams faster, more accurate, and auditable. 
          We bridge the gap between process complexity and human capacity through a <span className="mokoto-text brand-text">Composable Intelligence Network.</span>
        </p>
        
        <div className="philosophy-grid">
          <div className="philosophy-card">
            <div className="card-icon">
              <Users size={32} />
            </div>
            <h3 className="heading-3">Human-Centric Design</h3>
            <p className="body-medium">
              Every agent is designed to amplify human intelligence, not replace it. We build systems that respect expertise while removing repetitive burden.
            </p>
          </div>
          
          <div className="philosophy-card">
            <div className="card-icon">
              <Zap size={32} />
            </div>
            <h3 className="heading-3">Explainable AI</h3>
            <p className="body-medium">
              Transparency is non-negotiable. Every decision is logged, every grade is auditable. You always know why an agent made a choice.
            </p>
          </div>
          
          <div className="philosophy-card">
            <div className="card-icon">
              <Shield size={32} />
            </div>
            <h3 className="heading-3">Modular Architecture</h3>
            <p className="body-medium">
              Composable, scalable, and adaptable. Our agents work independently or as an orchestrated network. Start small, scale seamlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;