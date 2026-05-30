import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  return (
    <footer 
      className="footer-section reveal-section" 
      id="contact"
    >
      <div className="contact-box glass-card reveal-child" style={{ transitionDelay: '0.1s' }}>
        <h2 className="mono highlight" style={{ display: 'inline-block', marginBottom: '2rem' }}>
          &gt; Let's Work Together
        </h2>
        <form className="contact-form">
          <input type="text" placeholder="Name" className="mono" />
          <input type="email" placeholder="Email" className="mono" />
          <textarea placeholder="Message" rows={4} className="mono"></textarea>
          <button type="button" className="mono highlight submit-btn">[SEND]</button>
        </form>
      </div>

      <div className="footer-bottom">
        <div className="footer-bg-text">JITHU</div>
        
        <div className="footer-content">
          <div className="footer-left">
            <h3 className="sans">Scaling Start-ups for Growth.</h3>
          </div>
          
          <div className="footer-center mono">
            <a href="#about">[HOME]</a>
            <a href="#about-details">[ABOUT]</a>
            <a href="#services">[SERVICES]</a>
            <a href="#projects">[WORK]</a>
          </div>
          
          <div className="contact-links">
            <a href="mailto:jithusajiet@gmail.com" className="contact-link mono">
              [EMAIL: jithusajiet@gmail.com]
            </a>
            <a href="https://linkedin.com/in/jithu-saji" className="contact-link mono">
              [LINKEDIN]
            </a>
            <span className="contact-link mono">
              [PHONE: +91 8249268972]
            </span>
            <span className="contact-link mono">
              [LOCATION: Kannur]
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
