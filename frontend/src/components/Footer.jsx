import React from 'react';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/raven-logo.png" alt="RAVEN" className="footer-logo-image" />
            <h3 className="mokoto-text footer-brand-name">R.A.V.E.N. MULTIVERSE</h3>
            <p className="body-small footer-tagline">
              Building Autonomous Intelligence for Next-Gen Business
            </p>
          </div>

          <div className="footer-contact">
            <h4 className="heading-3 footer-section-title">Contact</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <Mail size={18} />
                <a href="mailto:raven@ravensolutions.us">raven@ravensolutions.us</a>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} />
                <a href="tel:+19097346827">+1 (909) 734-6827</a>
              </div>
              <div className="footer-contact-item">
                <MapPin size={18} />
                <span>El Segundo, CA 90245, USA</span>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="heading-3 footer-section-title">Quick Links</h4>
            <div className="footer-links-list">
              <button onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}>
                Solutions
              </button>
              <button onClick={() => document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' })}>
                Philosophy
              </button>
              <button onClick={() => document.getElementById('founders')?.scrollIntoView({ behavior: 'smooth' })}>
                Team
              </button>
              <a href="https://www.linkedin.com/company/raven-multiverse" target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="body-small footer-copyright">
            © 2025 <span className="mokoto-text">R.A.V.E.N. Multiverse</span>. All rights reserved.
          </p>
          <p className="body-small footer-note">
            Corporate Head Office: El Segundo, CA 90245, USA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;