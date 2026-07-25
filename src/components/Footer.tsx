import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const FORM_ACTION_URL = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSe2TX1AY4-pei-K1n1ZHsy6jE073APsHmhRoknlxfVqRwoEzA/formResponse";
  
  // Field mappings from Google Form DOM
  const NAME_ENTRY_ID = "entry.953264446";
  const EMAIL_ENTRY_ID = "entry.12092174";
  const MESSAGE_ENTRY_ID = "entry.1206682032";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setSubmitError(false);

    const formData = new FormData();
    formData.append(NAME_ENTRY_ID, name);
    formData.append(EMAIL_ENTRY_ID, email);
    formData.append(MESSAGE_ENTRY_ID, message);

    try {
      await fetch(FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData
      });
      
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Form submission error:", err);
      setIsSubmitting(false);
      setSubmitError(true);
    }
  };

  return (
    <footer 
      className="footer-section reveal-section" 
      id="contact"
    >
      <div className="contact-box glass-card reveal-child" style={{ transitionDelay: '0.1s' }}>
        <h2 className="mono highlight" style={{ display: 'inline-block', marginBottom: '2rem' }}>
          &gt; Let's Work Together
        </h2>

        {isSubmitted ? (
          <div className="success-state mono">
            <h3 className="highlight" style={{ marginBottom: '1rem' }}>&gt; TRANSMISSION SUCCESSFUL</h3>
            <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
              Thank you! Your message has been logged and transmitted successfully. I will review it and get in touch with you shortly.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)} 
              className="mono submit-btn"
              style={{ margin: 0 }}
            >
              [SEND NEW MESSAGE]
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="Name" 
              className="mono" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="mono" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
            <textarea 
              placeholder="Message" 
              rows={4} 
              className="mono"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSubmitting}
            ></textarea>
            
            {submitError && (
              <p className="mono" style={{ color: '#ff003c', fontSize: '0.9rem' }}>
                &gt; Error: Transmission failed. Please try again.
              </p>
            )}

            <button 
              type="submit" 
              className="animated-button mono" 
              disabled={isSubmitting}
            >
              <svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
              <span className="text">{isSubmitting ? 'Transmitting...' : 'Send'}</span>
              <span className="circle"></span>
              <svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
            </button>
          </form>
        )}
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
