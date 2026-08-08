import { useState, useEffect } from 'react';
import './Navigation.css';

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => { document.body.classList.remove('no-scroll'); };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-brand">JITHU SAJI<span className="accent-dot">.</span></a>

        {/* Desktop Links */}
        <nav className="nav-links-desktop">
          <a href="#about">ABOUT</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#skills">SKILLS</a>
          <a href="#services">SERVICES</a>
          <a href="#projects">WORK</a>
          <a href="#contact">CONTACT</a>
        </nav>

        <div className="nav-social-desktop">
          <a href="https://github.com" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://www.linkedin.com/in/jithu-saji" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>

        {/* Hamburger Button */}
        <button
          className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>

      {/* Mobile Slide-in Menu */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        <nav className="mobile-nav">
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#experience" onClick={closeMenu}>EXPERIENCE</a>
          <a href="#skills" onClick={closeMenu}>SKILLS</a>
          <a href="#services" onClick={closeMenu}>SERVICES</a>
          <a href="#projects" onClick={closeMenu}>WORK</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </nav>
        <div className="mobile-social">
          <a href="https://github.com" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://www.linkedin.com/in/jithu-saji" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
