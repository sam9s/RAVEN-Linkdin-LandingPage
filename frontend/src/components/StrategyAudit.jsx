import React from 'react';
import { Target, GitBranch, Map, ArrowRight } from 'lucide-react';
import './StrategyAudit.css';

const StrategyAudit = () => {
  return (
    <section className="strategy-audit-section">
      <div className="strategy-audit-container">
        <div className="audit-header">
          <h2 className="display-large audit-title">
            The <span className="mokoto-text brand-text">R.A.V.E.N.</span> AI Strategy Audit
          </h2>
          <div className="accent-line"></div>
          <p className="body-large audit-subtitle">
            Don't just implement AI. <span className="brand-text">Architect an Autonomous Future.</span>
          </p>
        </div>

        <div className="audit-content">
          <div className="audit-process">
            <h3 className="heading-2 process-title">The Process</h3>
            <p className="body-medium process-intro">
              Most businesses know they need AI, but few know where it will deliver the highest ROI. 
              Our Strategy Audit is a deep-dive session where our founders will sit with your team to:
            </p>
            
            <div className="process-steps">
              <div className="process-step">
                <div className="step-bullet"></div>
                <div className="step-content">
                  <h4 className="body-medium step-title">Identify Operational Bottlenecks</h4>
                  <p className="body-small step-description">Pinpoint the manual processes currently draining your resources.</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-bullet"></div>
                <div className="step-content">
                  <h4 className="body-medium step-title">Map Agent Workflows</h4>
                  <p className="body-small step-description">Determine which R.A.V.E.N. agents can be deployed to automate those specific gaps.</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-bullet"></div>
                <div className="step-content">
                  <h4 className="body-medium step-title">Design the Roadmap</h4>
                  <p className="body-small step-description">Create a step-by-step plan for moving from manual triage to autonomous operations.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="audit-benefits">
            <h3 className="heading-2 benefits-title">Key Benefits</h3>
            
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">
                  <Target size={28} />
                </div>
                <h4 className="heading-3 benefit-title">Identify High-ROI Bottlenecks</h4>
                <p className="body-small benefit-description">
                  Focus on the processes that will deliver maximum value when automated.
                </p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-icon">
                  <GitBranch size={28} />
                </div>
                <h4 className="heading-3 benefit-title">Custom Agent Mapping</h4>
                <p className="body-small benefit-description">
                  Match the right agents to your specific operational needs.
                </p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-icon">
                  <Map size={28} />
                </div>
                <h4 className="heading-3 benefit-title">Strategic Implementation Roadmap</h4>
                <p className="body-small benefit-description">
                  Get a clear, phased approach to autonomous transformation.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="audit-outcome">
          <div className="outcome-content">
            <h3 className="heading-2 outcome-title">The Outcome</h3>
            <p className="body-large outcome-description">
              A clear, actionable blueprint for your business's autonomous transformation.
            </p>
          </div>
          <a href="mailto:raven@ravensolutions.us?subject=Strategy Audit Request" className="btn-primary">
            Book Your Strategy Audit
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default StrategyAudit;