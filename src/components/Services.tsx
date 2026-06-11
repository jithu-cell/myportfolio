import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Zap, Layers } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: "DevOps & Automation",
    icon: <Cpu className="service-icon" />,
    description: "Streamline software delivery through CI/CD pipelines, Infrastructure as Code (Terraform), and automated deployment workflows that improve reliability and development speed."
  },
  {
    title: "Application Deployment & Hosting",
    icon: <Server className="service-icon" />,
    description: "Deploy and manage websites, APIs, and cloud-native applications with SSL configuration, domain management, monitoring, and production-ready hosting environments."
  },
  {
    title: "Serverless Solutions",
    icon: <Zap className="service-icon" />,
    description: "Developing cost-effective serverless applications using AWS Lambda and Azure Functions for scalable cloud operations."
  },
  {
    title: "Containerization & Kubernetes",
    icon: <Layers className="service-icon" />,
    description: "Containerize applications using Docker and deploy them with Kubernetes to ensure scalability, portability, high availability, and efficient resource utilization."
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
