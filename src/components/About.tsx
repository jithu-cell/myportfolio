import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Experience from './Experience';
import './About.css';

const About = () => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const closeStory = useCallback(() => setIsStoryOpen(false), []);

  useEffect(() => {
    if (isStoryOpen) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => { document.body.classList.remove('no-scroll'); };
  }, [isStoryOpen]);

  return (
    <section className="section-container reveal-section" id="about">
      <h2 className="section-title reveal-child">
        ABOUT<br />ME<span className="accent-dot">.</span>
      </h2>
      <div className="about-layout">
        <div className="about-body">
          <h3 className="about-subheading reveal-child" style={{ transitionDelay: '0.15s' }}>
            CLOUD ENGINEER<span className="accent-dot">.</span><br />
            TECHNICAL SUPPORT SPECIALIST<span className="accent-dot">.</span>
          </h3>

          <p className="about-desc reveal-child" style={{ transitionDelay: '0.25s' }}>
            With experience gained through cloud projects and industry internship exposure, I have worked on deploying cloud-native applications, managing virtualized environments, automating infrastructure, and developing AI-powered solutions on Azure and AWS.
          </p>
          <p className="about-desc reveal-child" style={{ transitionDelay: '0.3s' }}>
            My technical expertise includes Linux administration, Docker, Kubernetes, Python, cloud networking, and CI/CD automation. I am committed to continuous learning and enjoy solving complex technical challenges.
          </p>
          <p className="about-desc reveal-child" style={{ transitionDelay: '0.35s' }}>
            As a Technical Support Executive at Progbiz, I support ERP/CRM users through functional issues and business workflows, analyze and document bugs with the development team, and validate fixes before release, turning customer needs and feedback into practical product improvements.
          </p>

          <div className="about-actions reveal-child" style={{ transitionDelay: '0.45s' }}>
            <button className="animated-button" onClick={() => setIsStoryOpen(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" className="arr-2" viewBox="0 0 24 24">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
              <span className="text">MY STORY</span>
              <span className="circle"></span>
              <svg xmlns="http://www.w3.org/2000/svg" className="arr-1" viewBox="0 0 24 24">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
            </button>
            
            <a
              href="https://drive.google.com/file/d/1PBT472y8O0wqa9U3V9Sqlkro8_BwVQtO/view?usp=sharing"
              target="_blank" rel="noreferrer"
              className="animated-button"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="arr-2" viewBox="0 0 24 24">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
              <span className="text">RESUME</span>
              <span className="circle"></span>
              <svg xmlns="http://www.w3.org/2000/svg" className="arr-1" viewBox="0 0 24 24">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Portalled to <body>: the section's reveal transform would otherwise trap position:fixed */}
      {createPortal(
        <AnimatePresence>
          {isStoryOpen && (
            <motion.div
              className="story-portal"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] }}
            >
              <Experience onClose={closeStory} />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default About;
