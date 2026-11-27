import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimationFrame } from 'framer-motion';
import { FaAws, FaDocker, FaPython, FaGithub, FaLinux, FaUbuntu, FaNetworkWired, FaMicrosoft, FaTerminal, FaGoogle } from 'react-icons/fa';
import { SiKubernetes, SiTerraform, SiJenkins, SiGrafana } from 'react-icons/si';
import { useIsMobile } from '../hooks/useIsMobile';
import './SkillCloud.css';

const skills = [
  { name: 'AWS', icon: FaAws, color: '#FF9900', caption: 'AWS: Designing highly available architectures, utilizing ECS/EKS, VPC subnets, IAM security, S3 storage, and serverless compute pipelines.' },
  { name: 'AZURE', icon: FaMicrosoft, color: '#0089D6', caption: 'Microsoft Azure: Managing cloud networks, VM scale sets, Resource Groups, Azure Active Directory, and container hosting solutions.' },
  { name: 'KUBERNETES', icon: SiKubernetes, color: '#326CE5', caption: 'Kubernetes: Managing scalable container orchestrations, writing declarative YAML manifests, configuring ingress, and setting up persistent volumes.' },
  { name: 'TERRAFORM', icon: SiTerraform, color: '#7B42BC', caption: 'Terraform: Writing declarative Infrastructure as Code (IaC), managing tfstate files, provisioning multi-cloud platforms, and modularizing environments.' },
  { name: 'DOCKER', icon: FaDocker, color: '#2496ED', caption: 'Docker: Designing light-weight container images, configuring multi-stage Dockerfiles, and using Docker Compose to orchestrate local development setups.' },
  { name: 'LINUX', icon: FaLinux, color: '#FCC624', caption: 'Linux: System administration, directory structure navigation, package manager configurations, shell configurations, permissions, and systemd management.' },
  { name: 'UBUNTU', icon: FaUbuntu, color: '#E95420', caption: 'Ubuntu Server: Setting up hosting environments, compiling dependencies, system updates, user authorization, and firewall hardening.' },
  { name: 'JENKINS', icon: SiJenkins, color: '#D24939', caption: 'Jenkins: Creating pipeline scripts (Jenkinsfile), automating test suites, trigger webhooks, and orchestrating deployment stages.' },
  { name: 'GRAFANA', icon: SiGrafana, color: '#F46800', caption: 'Grafana: Configuring Prometheus/Loki data sources, creating complex visualization panels, and setting up active alarm systems.' },
  { name: 'GITHUB', icon: FaGithub, color: '#FFFFFF', caption: 'GitHub & Actions: Setting up branch protection rules, managing pull request approvals, and writing custom CI/CD automation workflows.' },
  { name: 'POWERSHELL', icon: FaTerminal, color: '#5391FE', caption: 'PowerShell Scripting: Automating administrative tasks, active directory queries, module imports, and system process scripting.' },
  { name: 'PYTHON', icon: FaPython, color: '#3776AB', caption: 'Python: Writing clean scripts, parsing data, building custom CLI utilities, doing automation scripting, and interacting with Cloud REST APIs.' },
  { name: 'NETWORKING', icon: FaNetworkWired, color: '#DFE104', caption: 'Cloud Networking: Establishing VPC peering, Subnets, Internet Gateways, NAT Gateways, Route Tables, security groups, and DNS records.' },
  { name: 'GOOGLE', icon: FaGoogle, color: '#EA4335', caption: 'Google Workspace Admin: Managing enterprise custom domains, SSO access policies, user accounts, shared drives, and security settings.' },
  { name: 'MS 365', icon: FaMicrosoft, color: '#EC6C24', caption: 'Microsoft 365: Configuring Entra ID integration, license provisioning, Exchange mailflow endpoints, and cloud compliance rules.' },
];

const LetterReveal = ({ text }: { text: string }) => {
  return (
    <div className="letter-reveal-container">
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: index * 0.015 }}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
};

const Orb = ({ skill, index, registerOrb, isHovered, onHoverStart, onHoverEnd }: any) => {
  const Icon = skill.icon;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  useEffect(() => {
    registerOrb(index, {
      x, y, 
      vx: (Math.random() - 0.5) * 2, 
      vy: (Math.random() - 0.5) * 2
    });
  }, [index, registerOrb, x, y]);

  return (
    <motion.div
      className="floating-orb"
      style={{ x, y }}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      animate={{ scale: isHovered ? 1.15 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className={`orb-glow ${isHovered ? 'active' : ''}`} style={{ backgroundColor: skill.color }} />
      <div className="orb-content">
        <Icon size={48} className="orb-icon" style={{ color: isHovered ? skill.color : 'var(--muted-fg)' }} />
        <span className="orb-name" style={{ color: isHovered ? 'var(--fg)' : 'var(--muted-fg)' }}>{skill.name}</span>
      </div>
    </motion.div>
  );
};

const SkillCloud = () => {
  const [activeCaption, setActiveCaption] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  
  const mouseX = useRef(-1000);
  const mouseY = useRef(-1000);
  const orbsRef = useRef<any[]>([]);
  const initialized = useRef(false);

  const registerOrb = useCallback((index: number, orbData: any) => {
    orbsRef.current[index] = orbData;
    if (orbsRef.current.filter(Boolean).length === skills.length && !initialized.current && containerRef.current) {
      const bounds = containerRef.current.getBoundingClientRect();
      orbsRef.current.forEach((orb) => {
        orb.x.set(Math.random() * (bounds.width - 120));
        orb.y.set(Math.random() * (bounds.height - 120));
      });
      initialized.current = true;
    }
  }, []);

  // Orbs re-mount when switching back from the mobile grid, so re-seed their positions
  useEffect(() => {
    if (isMobile) {
      orbsRef.current = [];
      initialized.current = false;
    }
  }, [isMobile]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.current = e.clientX - rect.left;
    mouseY.current = e.clientY - rect.top;
  };

  const handleMouseLeave = () => {
    mouseX.current = -1000;
    mouseY.current = -1000;
  };

  useAnimationFrame(() => {
    if (!containerRef.current || !initialized.current) return;
    const bounds = containerRef.current.getBoundingClientRect();
    const RADIUS = 60; 
    const width = bounds.width - RADIUS * 2;
    const height = bounds.height - RADIUS * 2;
    const mx = mouseX.current;
    const my = mouseY.current;

    for (let i = 0; i < orbsRef.current.length; i++) {
      const orb = orbsRef.current[i];
      if (!orb) continue;

      let currentX = orb.x.get();
      let currentY = orb.y.get();

      if (hoveredIndex === i) {
        orb.vx *= 0.8;
        orb.vy *= 0.8;
      } else {
        if (mx > -1000 && my > -1000) {
          const dx = mx - (currentX + RADIUS);
          const dy = my - (currentY + RADIUS);
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 300 && dist > 20) {
             orb.vx += (dx / dist) * 0.05;
             orb.vy += (dy / dist) * 0.05;
          }
        }
        const speed = Math.sqrt(orb.vx * orb.vx + orb.vy * orb.vy);
        if (speed < 0.3) {
          orb.vx += (Math.random() - 0.5) * 0.15;
          orb.vy += (Math.random() - 0.5) * 0.15;
        }
        orb.vx *= 0.98;
        orb.vy *= 0.98;
      }

      currentX += orb.vx;
      currentY += orb.vy;

      if (currentX <= 0) { currentX = 0; orb.vx *= -1; }
      if (currentX >= width) { currentX = width; orb.vx *= -1; }
      if (currentY <= 0) { currentY = 0; orb.vy *= -1; }
      if (currentY >= height) { currentY = height; orb.vy *= -1; }

      for (let j = i + 1; j < orbsRef.current.length; j++) {
        const orb2 = orbsRef.current[j];
        if (!orb2) continue;
        const dx = orb2.x.get() - currentX;
        const dy = orb2.y.get() - currentY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDistance = RADIUS * 1.8;
        
        if (dist < minDistance && dist > 0) {
           const overlap = minDistance - dist;
           const nx = dx / dist;
           const ny = dy / dist;
           const pushX = nx * overlap * 0.1;
           const pushY = ny * overlap * 0.1;
           
           currentX -= pushX;
           currentY -= pushY;
           orb2.x.set(orb2.x.get() + pushX);
           orb2.y.set(orb2.y.get() + pushY);
           
           orb.vx -= nx * 0.05;
           orb.vy -= ny * 0.05;
           orb2.vx += nx * 0.05;
           orb2.vy += ny * 0.05;
        }
      }

      orb.x.set(currentX);
      orb.y.set(currentY);
    }
  });

  return (
    <section className="section-container reveal-section" id="skills">
      <h2 className="section-title reveal-child">
        SKILLS<span className="accent-dot">.</span>
      </h2>
      <div className="skills-layout">
        <div className="skills-body">
          {isMobile ? (
            <div className="skills-grid reveal-child" style={{ transitionDelay: '0.2s' }}>
              {skills.map((skill, idx) => {
                const Icon = skill.icon;
                const active = hoveredIndex === idx;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    className={`skill-chip ${active ? 'is-active' : ''}`}
                    style={active ? { borderColor: skill.color } : undefined}
                    aria-pressed={active}
                    onClick={() => {
                      setHoveredIndex(active ? null : idx);
                      setActiveCaption(active ? null : skill.caption);
                    }}
                  >
                    <Icon size={26} style={{ color: active ? skill.color : 'var(--muted-fg)' }} />
                    <span>{skill.name}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div 
              className="skills-canvas reveal-child" 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ transitionDelay: '0.2s' }}
            >
              {skills.map((skill, idx) => (
                <Orb 
                  key={skill.name} 
                  skill={skill} 
                  index={idx}
                  registerOrb={registerOrb}
                  isHovered={hoveredIndex === idx}
                  onHoverStart={() => { setHoveredIndex(idx); setActiveCaption(skill.caption); }}
                  onHoverEnd={() => { setHoveredIndex(null); setActiveCaption(null); }}
                />
              ))}
            </div>
          )}

          <div className="skill-readout reveal-child" style={{ transitionDelay: '0.35s' }}>
            <AnimatePresence mode="wait">
              <motion.div key={activeCaption || 'default'} exit={{ opacity: 0 }}>
                {activeCaption ? (
                  <LetterReveal text={activeCaption} />
                ) : (
                  isMobile ? 'TAP A SKILL TO ANALYZE.' : 'HOVER OVER A FLOATING SKILL TO ANALYZE.'
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillCloud;
