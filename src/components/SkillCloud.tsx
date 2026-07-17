import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaDocker, FaPython, FaGithub, FaLinux, FaUbuntu, FaNetworkWired, FaMicrosoft, FaTerminal, FaGoogle } from 'react-icons/fa';
import { SiKubernetes, SiTerraform, SiJenkins, SiGrafana } from 'react-icons/si';
import './SkillCloud.css';

const skills = [
  { 
    name: 'AWS', 
    icon: FaAws, 
    color: '#FF9900', 
    caption: 'AWS: Designing highly available architectures, utilizing ECS/EKS, VPC subnets, IAM security, S3 storage, and serverless compute pipelines.' 
  },
  { 
    name: 'Microsoft Azure', 
    icon: FaMicrosoft, 
    color: '#0089D6', 
    caption: 'Microsoft Azure: Managing cloud networks, VM scale sets, Resource Groups, Azure Active Directory, and container hosting solutions.' 
  },
  { 
    name: 'Kubernetes', 
    icon: SiKubernetes, 
    color: '#326CE5', 
    caption: 'Kubernetes: Managing scalable container orchestrations, writing declarative YAML manifests, configuring ingress, and setting up persistent volumes.' 
  },
  { 
    name: 'Terraform', 
    icon: SiTerraform, 
    color: '#7B42BC', 
    caption: 'Terraform: Writing declarative Infrastructure as Code (IaC), managing tfstate files, provisioning multi-cloud platforms, and modularizing environments.' 
  },
  { 
    name: 'Docker', 
    icon: FaDocker, 
    color: '#2496ED', 
    caption: 'Docker: Designing light-weight container images, configuring multi-stage Dockerfiles, and using Docker Compose to orchestrate local development setups.' 
  },
  { 
    name: 'Linux', 
    icon: FaLinux, 
    color: '#FCC624', 
    caption: 'Linux: System administration, directory structure navigation, package manager configurations, shell configurations, permissions, and systemd management.' 
  },
  { 
    name: 'Ubuntu', 
    icon: FaUbuntu, 
    color: '#E95420', 
    caption: 'Ubuntu Server: Setting up hosting environments, compiling dependencies, system updates, user authorization, and firewall hardening.' 
  },
  { 
    name: 'Jenkins', 
    icon: SiJenkins, 
    color: '#D24939', 
    caption: 'Jenkins: Creating pipeline scripts (Jenkinsfile), automating test suites, trigger webhooks, and orchestrating deployment stages.' 
  },
  { 
    name: 'Grafana', 
    icon: SiGrafana, 
    color: '#F46800', 
    caption: 'Grafana: Configuring Prometheus/Loki data sources, creating complex visualization panels, and setting up active alarm systems.' 
  },
  { 
    name: 'GitHub', 
    icon: FaGithub, 
    color: '#FFFFFF', 
    caption: 'GitHub & Actions: Setting up branch protection rules, managing pull request approvals, and writing custom CI/CD automation workflows.' 
  },
  { 
    name: 'PowerShell', 
    icon: FaTerminal, 
    color: '#5391FE', 
    caption: 'PowerShell Scripting: Automating administrative tasks, active directory queries, module imports, and system process scripting.' 
  },
  { 
    name: 'Python', 
    icon: FaPython, 
    color: '#3776AB', 
    caption: 'Python: Writing clean scripts, parsing data, building custom CLI utilities, doing automation scripting, and interacting with Cloud REST APIs.' 
  },
  { 
    name: 'Networking', 
    icon: FaNetworkWired, 
    color: '#00F0FF', 
    caption: 'Cloud Networking: Establishing VPC peering, Subnets, Internet Gateways, NAT Gateways, Route Tables, security groups, and DNS records.' 
  },
  { 
    name: 'Google Workspace', 
    icon: FaGoogle, 
    color: '#EA4335', 
    caption: 'Google Workspace Admin: Managing enterprise custom domains, SSO access policies, user accounts, shared drives, and security settings.' 
  },
  { 
    name: 'Microsoft 365', 
    icon: FaMicrosoft, 
    color: '#EC6C24', 
    caption: 'Microsoft 365: Configuring Entra ID integration, license provisioning, Exchange mailflow endpoints, and cloud compliance rules.' 
  },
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
          {skills.map((skill) => {
            const Icon = skill.icon;
            // Generate random starting positions for the float to keep it organic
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
                  transition: { duration: 0.4, ease: [0.83, 0, 0.17, 1] as [number, number, number, number] }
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
