import React from 'react';
import './Navigation.css';

const Navigation = () => {
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-brand mono">
          <a href="#home">*</a>
        </div>
        <nav className="nav-links mono">
          <a href="#about">[ABOUT]</a>
          <a href="#experience">[EXPERIENCE]</a>
          <a href="#skills">[SKILLS]</a>
          <a href="#services">[SERVICES]</a>
          <a href="#projects">[WORK]</a>
          <a href="#contact">[CONTACT]</a>
        </nav>
        <div className="nav-social mono">
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/jithu-saji" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
