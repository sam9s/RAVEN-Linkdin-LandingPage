import React from 'react';
import { MessageSquare, Calendar, Target } from 'lucide-react';
import './ProductionSolutions.css';

const ProductionSolutions = () => {
  const solutions = [
    {
      acronym: 'R.A.C.E.N.',
      name: 'Customer Engagement Network',
      description: 'Context-aware communication across Chat, WhatsApp, and Email.',
      details: 'The AI Agent That Scales Context-Aware Communication. Automates customer replies and support using intelligent, channel-agnostic messaging that understands intent and maintains conversation history.',
      icon: MessageSquare,
    },
    {
      acronym: 'R.A.A.S.',
      name: 'Appointment Scheduler',
      description: 'Real-time resource optimization and conflict resolution.',
      details: 'The AI Agent That Optimizes Your Resources. Automatically manages appointments, resolves scheduling conflicts, and ensures maximum resource utilization with intelligent time-block management.',
      icon: Calendar,
    },
    {
      acronym: 'L.R.S.',
      name: 'Lead Response System',
      description: 'Instant intent interpretation and high-speed lead qualification.',
      details: 'Decision & Pricing Engine. Intelligent lead qualification and response automation that ensures no opportunity is missed. Instant intent interpretation with prioritized routing to sales teams.',
      icon: Target,
    },
  ];

  return (
    <section id="solutions" className="solutions-section grid-pattern">
      <div className="solutions-container">
        <div className="solutions-header">
          <div className="section-label mokoto-text">PRODUCTION-READY SOLUTIONS</div>
          <h2 className="display-large">Ready to Deploy <span className="brand-text">Agents</span></h2>
          <div className="accent-line"></div>
          <p className="body-large section-description">
            Battle-tested AI agents available for immediate integration. 
            Each agent is modular, explainable, and built to scale with your operations.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div key={index} className="solution-card">
                <div className="solution-card-header">
                  <div className="solution-icon">
                    <Icon size={32} />
                  </div>
                  <div className="solution-number mokoto-text">0{index + 1}</div>
                </div>
                
                <h3 className="mokoto-text solution-acronym">{solution.acronym}</h3>
                <h4 className="heading-3 solution-name">{solution.name}</h4>
                
                <p className="body-medium solution-description">{solution.description}</p>
                
                <div className="solution-divider"></div>
                
                <p className="body-small solution-details">{solution.details}</p>
                
                <div className="solution-card-footer">
                  <span className="status-badge mokoto-text">PRODUCTION READY</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductionSolutions;