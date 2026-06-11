import React from 'react';
import { Briefcase } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  return (
    <section className="section-container reveal-section" id="experience">
      <h2 className="section-title reveal-child" style={{ transitionDelay: '0.1s' }}>
        <span className="mono highlight">&gt; Experience</span>
      </h2>
      
      <div className="experience-container reveal-child" style={{ transitionDelay: '0.2s' }}>
        <div className="experience-card glass-card">
          <div className="experience-header">
            <div className="exp-title-group">
              <div className="exp-icon-wrapper">
                <Briefcase className="exp-icon" />
              </div>
              <div>
                <h3 className="mono exp-role">Cloud Intern</h3>
                <h4 className="mono exp-company">Febno Technologies</h4>
              </div>
            </div>
            <div className="exp-date mono highlight">[10/2025 – 04/2026]</div>
          </div>
          
          <ul className="exp-bullet-list mono">
            <li>
              <span className="bullet-cyan">&gt;</span> Gained experience with AWS (EC2, S3, IAM, Lambda, VPC) and Azure (VMs, Storage, Networking) for infrastructure deployment and resource management.
            </li>
            <li>
              <span className="bullet-cyan">&gt;</span> Assisted in managing virtual machines, storage and networking to enhance scalability and availability.
            </li>
            <li>
              <span className="bullet-cyan">&gt;</span> Hosted and deployed multiple websites using cPanel, Azure and AWS, managing domains, SSL and databases.
            </li>
            <li>
              <span className="bullet-cyan">&gt;</span> Configured and maintained Linux servers and MySQL databases.
            </li>
            <li>
              <span className="bullet-cyan">&gt;</span> Implemented virtualized environments using VMware and cloud platforms (Azure & AWS) to optimize resource utilization.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
