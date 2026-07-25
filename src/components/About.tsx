import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './About.css';

// Framer Motion staggered list variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1] as [number, number, number, number] // Custom quintic ease-out for ultra fluid motion
    }
  }
};

const About = () => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  // Lock body scroll when story portal is active to prevent background scrolling
  useEffect(() => {
    if (isStoryOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [isStoryOpen]);

  return (
    <section 
      className="section-container reveal-section" 
      id="about"
    >
      <div className="about-content">
        <h2 className="section-title reveal-child" style={{ transitionDelay: '0.1s' }}>
          <span className="mono highlight">&gt; About Me</span>
        </h2>
        
        <div className="about-paragraphs reveal-child" style={{ transitionDelay: '0.2s' }}>
          <p className="mono about-text">
            With experience gained through cloud projects and industry internship exposure, I have worked on deploying cloud-native applications, managing virtualized environments, automating infrastructure, and developing AI-powered solutions on Azure and AWS. My technical expertise includes Linux administration, Docker, Kubernetes, Python, cloud networking, and CI/CD automation.
          </p>
          <p className="mono about-text" style={{ marginTop: '1.2rem' }}>
            I am committed to continuous learning and enjoy solving complex technical challenges while helping organizations leverage modern cloud technologies to improve performance, reliability, and scalability.
          </p>
        </div>

        <div className="about-buttons reveal-child" style={{ marginTop: '2rem' }}>
          <motion.button 
            className="story-button glass-card mono"
            onClick={() => setIsStoryOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            [ANALYZE MY STORY]
          </motion.button>

          <motion.a 
            href="https://drive.google.com/file/d/135unUSm--hKaVUSuxZhYsLEQSfPOoHGB/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="resume-button glass-card mono"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            [ACCESS RESUME ↗]
          </motion.a>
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
            {/* Scrollable Timeline Content Body with smooth entrance motion */}
            <div className="portal-scroll-body">
              <motion.div 
                className="portal-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.h2 
                  className="portal-title mono highlight"
                  variants={itemVariants}
                >
                  &gt; THE CHRONICLES OF JITHU
                </motion.h2>

                <div className="timeline">
                  {/* Each timeline item triggers a smooth slide-up reveal when scrolled into view */}
                  <motion.div 
                    className="timeline-item"
                    variants={itemVariants}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <h3 className="mono">Cloud Intern</h3>
                    <p className="mono text-muted">Febno Technologies</p>
                    <span className="mono highlight">[01/2026 - 04/2026]</span>
                    <p className="mono timeline-desc">
                      Deployed multi-tier applications, managed AWS storage clusters, and implemented Azure virtual networking schemas under enterprise-grade SLA targets.
                    </p>
                  </motion.div>
                  
                  <motion.div 
                    className="timeline-item"
                    variants={itemVariants}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <h3 className="mono">Skill Diploma In Cloud Computing</h3>
                    <p className="mono text-muted">Techno Dot Academy of R&D&I</p>
                    <span className="mono highlight">[10/2025 - 04/2026]</span>
                    <p className="mono timeline-desc">
                      Advanced training in server administration, Docker deployments, Kubernetes cluster scaling, and infrastructure automating scripts.
                    </p>
                  </motion.div>

                  <motion.div 
                    className="timeline-item"
                    variants={itemVariants}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <h3 className="mono">BCA Graduate</h3>
                    <p className="mono text-muted">Bengaluru City University</p>
                    <span className="mono highlight">[2022 - 2025]</span>
                    <p className="mono timeline-desc">
                      Acquired core foundations in cloud paradigms, computational logic, object-oriented python structures, and relation database queries.
                    </p>
                  </motion.div>

                  <motion.div 
                    className="timeline-item"
                    variants={itemVariants}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <h3 className="mono">Certifications</h3>
                    <div className="timeline-certs">
                      <p className="mono">• Advanced Python Security — INFOSEC</p>
                      <p className="mono">• Enterprise Cloud Cybersecurity Simulation — FORAGE</p>
                    </div>
                  </motion.div>
                </div>

                {/* Footer Back Button with matching reveal motion */}
                <motion.div 
                  className="footer-back-container"
                  variants={itemVariants}
                >
                  <button
                    className="go-back-btn"
                    type="button"
                    onClick={() => setIsStoryOpen(false)}
                  >
                    <div className="go-back-icon-box">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1024 1024"
                        height="25px"
                        width="25px"
                      >
                        <path
                          d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
                          fill="#000000"
                        ></path>
                        <path
                          d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
                          fill="#000000"
                        ></path>
                      </svg>
                    </div>
                    <p className="go-back-text">Go Back</p>
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
