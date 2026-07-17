import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    id: "01",
    title: "3-Tier Application on AWS EKS",
    description: [
      "Built a production-grade 3-tier application architecture with React, Node.js/Express, and PostgreSQL, deployed on Amazon EKS with end-to-end automation.",
      "Provisioned a multi-AZ AWS infrastructure using Terraform (IaC), including VPC, EKS, RDS PostgreSQL, NAT Gateway, and managed node groups.",
      "Containerized applications using Docker, stored images in Amazon ECR, and deployed with Kubernetes Deployments, Services, Ingress, and AWS ALB Controller.",
      "Automated CI/CD using GitHub Actions and ArgoCD (GitOps) for zero-downtime Kubernetes deployments.",
      "Implemented Prometheus, Grafana, Alertmanager, RBAC, Network Policies, and Cluster Autoscaler for production monitoring and security."
    ],
    tech: ["AWS EKS", "Kubernetes", "Terraform", "ArgoCD", "Docker"],
    github: "https://github.com/jithu-cell/eks-3tier-project",
    video: "https://drive.google.com/file/d/1r2dudbkGJbq25IYYp1W98dvCmGa9-4q5/view?usp=sharing"
  },
  {
    id: "02",
    title: "Cloud Seeker",
    description: "Serverless AWS security platform using CloudTrail, EventBridge, Lambda, and DynamoDB for real-time threat monitoring with automated SNS alerts and CloudWatch alarms. Deployed via AWS SAM and GitHub CI/CD.",
    tech: ["AWS Lambda", "DynamoDB", "CloudFormation", "IAM"],
    github: "https://github.com/jithu-cell/cloud-seeker",
    video: "https://drive.google.com/file/d/1fln44Xc1BGum35zI-2NvtvGju1vTHwQe/view?usp=drive_link"
  },
  {
    id: "03",
    title: "Azure AI Chatbot",
    description: "Production-ready AI Chatbot on Azure using Azure OpenAI for GPT-based chat and PDF understanding. Serverless APIs with Azure Functions, SQL Database, and secure authentication.",
    tech: ["Azure OpenAI", "Azure Functions", "Node.js", "SQL"],
    github: "https://github.com/jithu-cell/azure-ai-chatbot",
    video: "https://drive.google.com/file/d/16Yx7K7iPH8EwbtLg6XhbXPzFknjtP7Mt/view?usp=drive_link"
  },
  {
    id: "04",
    title: "Real Estate Management System",
    description: "Web-based platform to manage property listings, sales, rentals and user accounts. Built property search, contact forms, image uploads and admin approval functionality.",
    tech: ["HTML", "JavaScript", "PHP", "Python"],
    github: "https://github.com/jithu-cell/RealEstate-PHP",
    video: null
  }
];

const Projects = () => {
  return (
    <section className="section-container reveal-section" id="projects">
      <h2 className="section-title reveal-child" style={{ transitionDelay: '0.1s' }}>
        <span className="mono highlight">&gt; Featured Work</span>
      </h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            className="project-card glass-card reveal-child"
            style={{ transitionDelay: `${0.15 * (index + 2)}s` }}
            whileHover={{ y: -10, transition: { duration: 0.4 } }}
          >
            <div className="project-id mono">{project.id}</div>
            <div className="project-content">
              <h3>{project.title}</h3>
              {Array.isArray(project.description) ? (
                <ul className="mono project-description-list" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', opacity: 0.8, fontSize: '0.9rem' }}>
                  {project.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mono">{project.description}</p>
              )}
              
              <div className="project-tags">
                {project.tech.map(tag => (
                  <span key={tag} className="tag mono">[{tag}]</span>
                ))}
              </div>

              {/* Action Buttons for Project repositories & demos */}
              <div className="project-links">
                {project.github && (
                  <motion.a 
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn github-btn mono"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    [GITHUB]
                  </motion.a>
                )}
                {project.video && (
                  <motion.a 
                    href={project.video}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn video-btn mono"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    [DEMO VIDEO]
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
