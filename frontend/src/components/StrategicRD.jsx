import React from 'react';
import { AlertTriangle, ShieldCheck, Scale } from 'lucide-react';
import './StrategicRD.css';

const StrategicRD = () => {
  const rdProjects = [
    {
      acronym: 'R.A.A.D.',
      name: 'Analysis & Anomaly Detection',
      subtitle: 'Intake Risk Intelligence',
      icon: AlertTriangle,
    },
    {
      acronym: 'R.A.Q.E.N.',
      name: 'Quality Assurance Engineer',
      subtitle: 'Auditable Quality Grading',
      icon: ShieldCheck,
    },
    {
      acronym: 'R.A.L.C.E.',
      name: 'Legal Compliance Engine',
      subtitle: 'Real-time Safeguards',
      icon: Scale,
    },
  ];

  return (
    <section className="rd-section">
      <div className="rd-container">
        <div className="rd-header">
          <div className="section-label mokoto-text">STRATEGIC R&D</div>
          <h2 className="display-medium">Future <span className="brand-text">Intelligence</span></h2>
          <div className="accent-line"></div>
          <p className="body-medium rd-description">
            Next-generation agents in active development. Exploring the frontier of compliance, quality assurance, and risk detection.
          </p>
        </div>

        <div className="rd-grid">
          {rdProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div key={index} className="rd-card">
                <div className="rd-icon">
                  <Icon size={28} />
                </div>
                <h4 className="mokoto-text rd-acronym">{project.acronym}</h4>
                <h5 className="heading-3 rd-name">{project.name}</h5>
                <p className="body-small rd-subtitle">{project.subtitle}</p>
                <div className="rd-status mokoto-text">IN DEVELOPMENT</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StrategicRD;