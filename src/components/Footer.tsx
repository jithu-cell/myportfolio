import { useState } from 'react';
import type { FormEvent } from 'react';
import MarqueeComponent from 'react-fast-marquee';
import './Footer.css';

const Marquee = (MarqueeComponent as any).default || MarqueeComponent;

const Footer = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const FORM_ACTION_URL = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSe2TX1AY4-pei-K1n1ZHsy6jE073APsHmhRoknlxfVqRwoEzA/formResponse";
  const NAME_ENTRY_ID = "entry.953264446";
  const EMAIL_ENTRY_ID = "entry.12092174";
  const MESSAGE_ENTRY_ID = "entry.1206682032";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSubmitting(true);
    setSubmitError(false);

    const formData = new FormData();
    formData.append(NAME_ENTRY_ID, name);
    formData.append(EMAIL_ENTRY_ID, email);
    formData.append(MESSAGE_ENTRY_ID, message);

    try {
      await fetch(FORM_ACTION_URL, { method: "POST", mode: "no-cors", body: formData });
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName(""); setEmail(""); setMessage("");
    } catch {
      setIsSubmitting(false);
      setSubmitError(true);
    }
  };

  return (
    <footer className="footer-section reveal-section" id="contact">
      {/* Stats Marquee */}
      <div className="stats-marquee">
        <Marquee speed={80} gradient={false} autoFill={true}>
          <span className="marquee-item">AWS ★</span>
          <span className="marquee-item">AZURE ★</span>
          <span className="marquee-item">KUBERNETES ★</span>
          <span className="marquee-item">TERRAFORM ★</span>
          <span className="marquee-item">DOCKER ★</span>
          <span className="marquee-item">CI/CD ★</span>
          <span className="marquee-item">LINUX ★</span>
          <span className="marquee-item">PYTHON ★</span>
        </Marquee>
      </div>

      {/* Contact Form */}
      <div className="contact-section">
        <div className="contact-layout">
          <div className="contact-left">
            <h2 className="section-title reveal-child">
              LET'S WORK<br />TOGETHER<span className="accent-dot">.</span>
            </h2>
          </div>

          <div className="contact-right reveal-child" style={{ transitionDelay: '0.2s' }}>
            {isSubmitted ? (
              <div className="success-msg">
                <h3>TRANSMISSION SUCCESSFUL<span className="accent-dot">.</span></h3>
                <p>Your message has been received. I'll get back to you shortly.</p>
                <button className="btn-primary" onClick={() => setIsSubmitted(false)}>SEND ANOTHER</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input type="text" placeholder="NAME" required value={name} onChange={e => setName(e.target.value)} disabled={isSubmitting} />
                <input type="email" placeholder="EMAIL" required value={email} onChange={e => setEmail(e.target.value)} disabled={isSubmitting} />
                <textarea placeholder="MESSAGE" rows={4} required value={message} onChange={e => setMessage(e.target.value)} disabled={isSubmitting} />
                {submitError && <p className="form-error">ERROR: TRANSMISSION FAILED. RETRY.</p>}
                <button type="submit" className="swipe" disabled={isSubmitting}>
                  {isSubmitting ? 'SENDING' : 'SEND'}
                  <span className="swipe-container">
                    <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0h24v24H0z" fill="none"></path>
                      <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" fill="currentColor"></path>
                    </svg>
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bg-text">JITHU</div>
        <div className="footer-content">
          <div className="footer-brand">
            <h3>JITHU SAJI<span className="accent-dot">.</span></h3>
            <p>Cloud & DevOps Engineer</p>
          </div>
          <div className="footer-links">
            <a href="#home">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#services">SERVICES</a>
            <a href="#projects">WORK</a>
          </div>
          <div className="footer-contact-links">
            <a href="mailto:jithusajiet@gmail.com">JITHUSAJIET@GMAIL.COM</a>
            <a href="https://linkedin.com/in/jithu-saji" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            <span>+91 8249268972</span>
            <span>KANNUR, INDIA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
