import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Experience from './Experience';
import './About.css';

const About = () => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);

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
            DEVOPS SPECIALIST<span className="accent-dot">.</span>
          </h3>

          <p className="about-desc reveal-child" style={{ transitionDelay: '0.25s' }}>
            With experience gained through cloud projects and industry internship exposure, I have worked on deploying cloud-native applications, managing virtualized environments, automating infrastructure, and developing AI-powered solutions on Azure and AWS.
          </p>
          <p className="about-desc reveal-child" style={{ transitionDelay: '0.3s' }}>
            My technical expertise includes Linux administration, Docker, Kubernetes, Python, cloud networking, and CI/CD automation. I am committed to continuous learning and enjoy solving complex technical challenges.
          </p>

          <div className="about-actions reveal-child" style={{ transitionDelay: '0.4s' }}>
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
              href="https://drive.google.com/file/d/16RZLgS3mAw-ZtpDEpf38C0uscIOYfhe6/view?usp=sharing"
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

      <AnimatePresence>
        {isStoryOpen && (
          <motion.div
            className="story-portal"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(150% at 50% 50%)' }}
            exit={{ clipPath: 'circle(0% at 50% 50%)' }}
            transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1] as [number, number, number, number] }}
          >
            <div className="portal-scroll-body" id="story-portal-scroll" data-lenis-prevent="true">
              <div id="story-portal-content">
                {/* The Legendary GSAP Experience Pipeline Component nested perfectly here */}
                <Experience />

                <motion.div 
                  className="portal-back-container" 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  style={{ position: 'relative', zIndex: 100, display: 'flex', justifyContent: 'center', paddingBottom: '4rem' }}
                >
                  <button className="btn-primary" onClick={() => setIsStoryOpen(false)}>
                    ← GO BACK
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
