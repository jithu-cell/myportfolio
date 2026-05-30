import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaMicrosoft, FaDocker, FaNetworkWired, FaCubes, FaPython } from 'react-icons/fa';
import './SkillCloud.css';

const skills = [
  { name: 'AWS', icon: FaAws, color: '#FF9900', caption: 'Architecting scalable and secure cloud infrastructure.' },
  { name: 'Azure', icon: FaMicrosoft, color: '#0089D6', caption: 'Deploying and managing virtual machines and services.' },
  { name: 'Docker', icon: FaDocker, color: '#2496ED', caption: 'Containerizing applications for consistent environments.' },
  { name: 'Kubernetes', icon: FaNetworkWired, color: '#326CE5', caption: 'Orchestrating containerized workloads at scale.' },
  { name: 'Terraform', icon: FaCubes, color: '#7B42BC', caption: 'Infrastructure as Code (IaC) specialist.' },
  { name: 'Python', icon: FaPython, color: '#3776AB', caption: 'Scripting for automation and security intelligence.' },
];

const SkillCloud = () => {
  const [activeCaption, setActiveCaption] = useState<string | null>(null);

  return (
    <section 
      className="section-container reveal-section" 
      id="skills"
    >
      <h2 className="section-title reveal-child" style={{ transitionDelay: '0.1s' }}>
        <span className="mono highlight">&gt; Skills & Tools</span>
      </h2>
      
      <div className="skill-cloud-container reveal-child" style={{ transitionDelay: '0.25s' }}>
        <div className="cloud-wrapper">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            // Generate random starting positions for the float
            const randomX = Math.random() * 40 - 20;
            const randomY = Math.random() * 40 - 20;
            const randomDelay = Math.random() * 2;

            return (
              <motion.div
                key={skill.name}
                className="skill-icon-wrapper"
                onHoverStart={() => setActiveCaption(skill.caption)}
                onHoverEnd={() => setActiveCaption(null)}
                animate={{
                  y: [randomY, randomY - 15, randomY],
                  x: [randomX, randomX + 10, randomX],
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: randomDelay,
                }}
                whileHover={{
                  y: 0,
                  x: 0,
                  scale: 1.1,
                  transition: { duration: 0.4, ease: [0.83, 0, 0.17, 1] }
                }}
              >
                <div className="skill-icon glass-card">
                  <Icon size={40} style={{ color: skill.color }} />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="skill-caption mono">
          {activeCaption ? `> ${activeCaption}` : '> Hover over a skill to analyze.'}
        </div>
      </div>
    </section>
  );
};

export default SkillCloud;
