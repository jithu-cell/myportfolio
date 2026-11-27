import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import './Projects.css';

const projects = [
  {
    id: "01", title: "3-TIER APP ON AWS EKS",
    description: "Production-grade 3-tier architecture with React, Node.js/Express, and PostgreSQL on Amazon EKS. Terraform IaC, GitHub Actions CI/CD, ArgoCD GitOps, Prometheus + Grafana monitoring.",
    tech: ["AWS EKS", "KUBERNETES", "TERRAFORM", "ARGOCD", "DOCKER"],
    github: "https://github.com/jithu-cell/eks-3tier-project",
    video: "https://drive.google.com/file/d/1r2dudbkGJbq25IYYp1W98dvCmGa9-4q5/view?usp=sharing"
  },
  {
    id: "02", title: "CLOUD SEEKER",
    description: "Serverless AWS security platform using CloudTrail, EventBridge, Lambda, and DynamoDB for real-time threat monitoring with automated SNS alerts.",
    tech: ["AWS LAMBDA", "DYNAMODB", "CLOUDFORMATION", "IAM"],
    github: "https://github.com/jithu-cell/cloud-seeker",
    video: "https://drive.google.com/file/d/1fln44Xc1BGum35zI-2NvtvGju1vTHwQe/view?usp=drive_link"
  },
  {
    id: "03", title: "AZURE AI CHATBOT",
    description: "Production-ready AI Chatbot on Azure using Azure OpenAI for GPT-based chat and PDF understanding. Serverless APIs with Azure Functions.",
    tech: ["AZURE OPENAI", "AZURE FUNCTIONS", "NODE.JS", "SQL"],
    github: "https://github.com/jithu-cell/azure-ai-chatbot",
    video: "https://drive.google.com/file/d/16Yx7K7iPH8EwbtLg6XhbXPzFknjtP7Mt/view?usp=drive_link"
  },
  {
    id: "04", title: "REAL ESTATE SYSTEM",
    description: "Web-based platform to manage property listings, sales, rentals and user accounts. Built property search, contact forms, image uploads and admin approval.",
    tech: ["HTML", "JAVASCRIPT", "PHP", "PYTHON"],
    github: "https://github.com/jithu-cell/RealEstate-PHP",
    video: null
  }
];

const WireframeBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-500, 500], [15, -15]), { damping: 30, stiffness: 100 });
  const rotateY = useSpring(useTransform(mouseX, [-500, 500], [-15, 15]), { damping: 30, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div className="wireframe-container" style={{ rotateX, rotateY }}>
      <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="wireframe-svg">
        <defs>
          <pattern id="gridPattern" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPattern)" />
        
        {/* Dynamic Nodes */}
        <circle cx="250" cy="200" r="6" fill="rgba(0,0,0,0.4)" />
        <circle cx="750" cy="300" r="8" fill="rgba(0,0,0,0.3)" />
        <circle cx="450" cy="800" r="5" fill="rgba(0,0,0,0.5)" />
        <circle cx="850" cy="700" r="7" fill="rgba(0,0,0,0.4)" />
        <circle cx="150" cy="600" r="4" fill="rgba(0,0,0,0.4)" />
        
        {/* Connections */}
        <path d="M250,200 L750,300 L850,700 L450,800 L150,600 Z" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="2" strokeDasharray="6,6" />
        <path d="M250,200 L450,800" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        <path d="M750,300 L150,600" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
      </svg>
    </motion.div>
  );
};

const ProjectCard = ({ project, index, progress, total, isMobile }: any) => {
  // p = 0 means current focus. p = -1 is next in queue. p = 1 is flown past.
  const p = useTransform(progress, (v: number) => (v - index / total) * total);

  // Phones get a gentler fly-past so the outgoing card doesn't fill the screen with giant text
  // On phones the last card stays put instead of flying away, so the section never ends on an empty screen
  const holdLast = isMobile && index === total - 1;
  const scale = useTransform(p, [-2, -1, 0, 1], isMobile ? [0.4, 0.8, 1, holdLast ? 1 : 1.6] : [0.2, 0.6, 1, 3.5]);
  const opacity = useTransform(
    p,
    isMobile ? [-2, -1, 0, 0.3, 1] : [-2, -1, 0, 0.6, 1],
    isMobile ? [0, 0.25, 1, holdLast ? 1 : 0, holdLast ? 1 : 0] : [0, 0.3, 1, 1, 0]
  );
  const blurValue = useTransform(p, [-2, -1, 0, 1], [20, 10, 0, 0]);
  const filter = useTransform(blurValue, v => `blur(${v}px)`);
  
  // Disable clicks if not actively in front
  const display = useTransform(p, v => (v > -1.5 && (v < 1 || holdLast)) ? 'flex' : 'none');
  const pointerEvents = useTransform(p, v => (v > -0.2 && (v < 0.2 || holdLast)) ? 'auto' : 'none');
  
  const zIndex = total - index;

  // Parallax inner elements
  const titleScale = useTransform(p, [0, 1], [1, isMobile ? (holdLast ? 1 : 1.1) : 1.4]);
  const bodyY = useTransform(p, [0, 1], [0, isMobile ? (holdLast ? 0 : 40) : 100]);

  return (
    <motion.div 
      className="tunnel-card"
      style={{ scale, opacity, filter, display, pointerEvents, zIndex }}
    >
       <motion.div className="tunnel-header" style={{ scale: titleScale }}>
          <span className="tunnel-num">{project.id}</span>
          <h3 className="tunnel-title">{project.title}</h3>
       </motion.div>
       <motion.div className="tunnel-body" style={{ y: bodyY }}>
          <p className="tunnel-desc">{project.description}</p>
          <div className="tunnel-tech">
             {project.tech.map((t: string) => (
                <span key={t} className="tech-badge">{t}</span>
             ))}
          </div>
          <div className="tunnel-links">
             <a href={project.github} target="_blank" rel="noreferrer" className="tunnel-btn">GITHUB</a>
             {project.video && <a href={project.video} target="_blank" rel="noreferrer" className="tunnel-btn">VIDEO</a>}
          </div>
       </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section className="tunnel-section" ref={containerRef} id="projects">
      <div className="tunnel-sticky-view">
        <WireframeBackground />
        
        <h2 className="tunnel-section-title">WORK<span className="accent-dot">.</span></h2>

        <div className="tunnel-cards-container">
           {projects.map((p, i) => (
              <ProjectCard 
                key={p.id} 
                project={p} 
                index={i} 
                progress={scrollYProgress} 
                total={projects.length} 
                isMobile={isMobile}
              />
           ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
