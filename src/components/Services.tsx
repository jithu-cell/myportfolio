import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, ShieldAlert, TerminalSquare } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: "Cloud Infrastructure",
    icon: <Cloud className="service-icon" />,
    description: "Deployed and managed scalable virtual machines, storage, and networking on AWS and Microsoft Azure."
  },
  {
    title: "Server & Database Administration",
    icon: <TerminalSquare className="service-icon" />,
    description: "Configured and maintained Linux servers (Ubuntu, Kali) and MySQL databases."
  },
  {
    title: "Security & Networking",
    icon: <ShieldAlert className="service-icon" />,
    description: "Implemented Firewalls, VLANs, VPNs, VPC, and Load Balancing to optimize resource utilization and security."
  }
];

const Services = () => {
  return (
    <section className="section-container reveal-section" id="services">
      <h2 className="section-title reveal-child" style={{ transitionDelay: '0.1s' }}>
        <span className="mono highlight">&gt; Services</span>
      </h2>
      
      <div className="services-grid">
        {services.map((service, index) => (
          <div 
            key={index}
            className="service-card glass-card reveal-child"
            style={{ transitionDelay: `${0.15 * (index + 2)}s` }}
          >
            <div className="service-header">
              {service.icon}
              <h3 className="mono">{service.title}</h3>
            </div>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
