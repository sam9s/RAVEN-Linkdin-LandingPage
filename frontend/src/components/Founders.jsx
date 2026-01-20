import React from 'react';
import { MapPin, Mail, Phone, Linkedin } from 'lucide-react';
import './Founders.css';

const Founders = () => {
  const founders = [
    {
      name: 'Sammy Singh',
      title: 'Founder & CTO',
      bio: 'Visionary architect of the R.A.V.E.N. ecosystem. Sammy leads the technical vision and engineering strategy, building autonomous intelligence systems that bridge human expertise with machine precision.',
      location: 'New Delhi, India',
      phone: '+91 9810826324',
      image: null, // Placeholder
    },
    {
      name: 'Sharad Bhutani',
      title: 'Co-Founder & COO',
      bio: 'Operational strategist scaling global automation models. Sharad drives business development and operational excellence, ensuring seamless deployment and client success across markets.',
      location: 'El Segundo, CA 90245, USA',
      phone: '+1 (909) 734-6827',
      image: null, // Placeholder
    },
  ];

  return (
    <section id="founders" className="founders-section">
      <div className="founders-container">
        <div className="founders-header">
          <div className="section-label mokoto-text">THE FOUNDERS</div>
          <h2 className="display-large">Built by <span className="brand-text">Visionaries</span></h2>
          <div className="accent-line"></div>
          <p className="body-large section-description">
            A global partnership combining technical innovation with operational mastery.
          </p>
        </div>

        <div className="founders-grid">
          {founders.map((founder, index) => (
            <div key={index} className="founder-card">
              <div className="founder-image-container">
                <div className="founder-image-placeholder">
                  <div className="placeholder-initials">
                    {founder.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </div>
              
              <div className="founder-info">
                <h3 className="heading-2 founder-name">{founder.name}</h3>
                <p className="mokoto-text founder-title">{founder.title}</p>
                
                <div className="founder-divider"></div>
                
                <p className="body-medium founder-bio">{founder.bio}</p>
                
                <div className="founder-contact">
                  <div className="contact-item">
                    <MapPin size={18} />
                    <span>{founder.location}</span>
                  </div>
                  {founder.phone && (
                    <div className="contact-item">
                      <Phone size={18} />
                      <a href={`tel:${founder.phone}`}>{founder.phone}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Founders;