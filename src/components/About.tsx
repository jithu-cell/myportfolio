import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './About.css';

const About = () => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  return (
    <section 
      className="section-container reveal-section" 
      id="about-details"
    >
      <div className="about-content">
        <h2 className="section-title reveal-child" style={{ transitionDelay: '0.1s' }}>
          <span className="mono highlight">&gt; About Me</span>
        </h2>
        
        <p className="mono about-text reveal-child" style={{ transitionDelay: '0.2s' }}>
          Knowledgeable in AWS and Microsoft Azure with experience in deploying applications and managing virtual machines. Skilled in Linux administration, Python, PowerShell scripting, and SQL databases. Eager to contribute technical skills and continuously learn while supporting modern cloud environments.
        </p>

        <motion.button 
          className="story-button glass-card mono"
          onClick={() => setIsStoryOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          [MY_STORY]
        </motion.button>
      </div>

      <AnimatePresence>
        {isStoryOpen && (
          <motion.div 
            className="story-portal"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(150% at 50% 50%)' }}
            exit={{ clipPath: 'circle(0% at 50% 50%)' }}
            transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1] }}
          >
            <div className="portal-content">
              <button className="close-button mono highlight" onClick={() => setIsStoryOpen(false)}>
                [CLOSE]
              </button>
              <div className="timeline">
                <div className="timeline-item">
                  <h3 className="mono">Cloud Intern</h3>
                  <p className="mono">Febno Technologies</p>
                  <span className="mono highlight">01/2026 - 04/2026</span>
                </div>
                <div className="timeline-item">
                  <h3 className="mono">Skill Diploma In Cloud Computing</h3>
                  <p className="mono">Techno Dot Academy of R&D&I</p>
                  <span className="mono highlight">10/2025 - 04/2026</span>
                </div>
                <div className="timeline-item">
                  <h3 className="mono">BCA Graduate</h3>
                  <p className="mono">Bengaluru City University</p>
                  <span className="mono highlight">2022 - 2025</span>
                </div>
                <div className="timeline-item">
                  <h3 className="mono">Certifications</h3>
                  <p className="mono">Advanced Python - INFOSEC</p>
                  <p className="mono">Cybersecurity Job Simulation - FORAGE</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
