import type { MouseEvent } from 'react';
import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

// ... ScrambleText Component omitted for brevity, keeping it exactly the same
const ScrambleText = ({ text, active }: { text: string; active: boolean }) => {
  const [displayText, setDisplayText] = useState("00");
  const chars = "0123456789!@#$%^&*()";
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useLayoutEffect(() => {
    if (active) {
      let iteration = 0;
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      intervalRef.current = setInterval(() => {
        setDisplayText(text.split("").map((_, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join(""));
        
        if (iteration >= text.length) clearInterval(intervalRef.current!);
        iteration += 1 / 3;
      }, 50);
    } else {
      setDisplayText(text);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active, text]);

  return <>{displayText}</>;
};

const timelineData = [
  {
    id: "01",
    role: "CLOUD INTERN",
    company: "FEBNO TECHNOLOGIES",
    date: "01/2026 — 04/2026",
    desc: [
      "Deployed multi-tier applications, managed AWS storage clusters, and implemented Azure virtual networking schemas under enterprise-grade SLA targets."
    ]
  },
  {
    id: "02",
    role: "SKILL DIPLOMA IN CLOUD COMPUTING",
    company: "TECHNO DOT ACADEMY OF R&D&I",
    date: "10/2025 — 04/2026",
    desc: [
      "Advanced training in server administration, Docker deployments, Kubernetes cluster scaling, and infrastructure automating scripts."
    ]
  },
  {
    id: "03",
    role: "BCA GRADUATE",
    company: "BENGALURU CITY UNIVERSITY",
    date: "2022 — 2025",
    desc: [
      "Acquired core foundations in cloud paradigms, computational logic, object-oriented python structures, and relational database queries."
    ]
  },
  {
    id: "04",
    role: "CERTIFICATIONS",
    company: "INFOSEC & FORAGE",
    date: "2024",
    desc: [
      "• Advanced Python Security — INFOSEC",
      "• Enterprise Cloud Cybersecurity Simulation — FORAGE"
    ]
  }
];

const Experience = () => {
  const containerRef = useRef<HTMLElement>(null);
  const pipelineGlowRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeNodes, setActiveNodes] = useState<boolean[]>(new Array(timelineData.length).fill(false));

  useLayoutEffect(() => {
    const scroller = document.getElementById("story-portal-scroll");
    const content = document.getElementById("story-portal-content");
    if (!scroller || !content) return;

    const isMobile = window.innerWidth <= 900;
    let lenis: Lenis | null = null;
    let rafId: number;

    if (!isMobile) {
      // Initialize dedicated Lenis smooth scroll for the modal (Desktop only)
      lenis = new Lenis({
        wrapper: scroller,
        content: content,
        lerp: 0.06, // Lower lerp creates a much heavier, buttery momentum curve
        wheelMultiplier: 0.9, // Slightly slower scroll speed for better control
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis?.raf(time);
        ScrollTrigger.update();
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      // Sync Lenis with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => { lenis?.raf(time * 1000) });
      gsap.ticker.lagSmoothing(0);
    }

    let ctx = gsap.context(() => {
      
      // 1. Pipeline Glow Animation
      gsap.fromTo(pipelineGlowRef.current, 
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            scroller: scroller,
            start: "top 50%", // start glowing when header reaches middle
            end: "bottom 80%", // finish glowing when bottom of container reaches 80%
            scrub: true,
          }
        }
      );

      // 2. Depth of Field & Active Window Card Reveals
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        
        // Setup initial blurred, offset state (folded back)
        gsap.set(card, { opacity: 0.25, filter: "blur(10px)", x: 30, rotateX: -15, scale: 0.95 });
        
        ScrollTrigger.create({
          trigger: card,
          scroller: scroller,
          start: "top 70%", // Card enters lower-middle viewport
          end: "bottom 30%", // Card leaves upper-middle viewport
          onEnter: () => activateCard(card, i),
          onLeave: () => deactivateCard(card, i, 1),
          onEnterBack: () => activateCard(card, i),
          onLeaveBack: () => deactivateCard(card, i, -1)
        });
      });
      
    }, containerRef);
    
    return () => {
      ctx.revert();
      lenis?.destroy();
      if (rafId !== undefined) cancelAnimationFrame(rafId);
    };
  }, []);

  const activateCard = (card: HTMLDivElement, i: number) => {
    // using custom cubic-bezier string which GSAP natively parses!
    gsap.to(card, { opacity: 1, filter: "blur(0px)", x: 0, rotateX: 0, scale: 1, duration: 0.8, ease: "cubic-bezier(0.16, 1, 0.3, 1)" });
    setActiveNodes(prev => {
      const next = [...prev];
      next[i] = true;
      return next;
    });
  };
  
  const deactivateCard = (card: HTMLDivElement, i: number, direction: number) => {
    // direction 1 = scrolling down (card goes above viewport)
    // direction -1 = scrolling up (card goes below viewport)
    gsap.to(card, { opacity: 0.4, filter: "blur(5px)", rotateX: direction * 15, scale: 0.95, duration: 0.8, ease: "power2.out" });
    setActiveNodes(prev => {
      const next = [...prev];
      next[i] = false;
      return next;
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // 3D Tilt calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5; // Subtle 5 deg tilt
    const rotateY = ((x - centerX) / centerX) * 5;
    
    // Apply GSAP tilt overriding ScrollTrigger's base rotateX temporarily
    gsap.to(card, { rotateX, rotateY, duration: 0.3, ease: "power2.out", overwrite: "auto" });
    
    // Liquid neon radial gradient mapping
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    // Reset tilt, but maintain opacity/scale state based on if it's active
    // If it's active, rotateX should be 0. We'll just reset to 0. 
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "power2.out", overwrite: "auto" });
  };

  return (
    <section className="chronicles-section" id="experience" ref={containerRef}>
      <h2 className="chronicles-header">
        THE CHRONICLES<span className="accent-dot" style={{ color: '#DFFF00' }}>.</span>
      </h2>

      <div className="timeline-container">
        {/* The Cybernetic Pipeline */}
        <div className="pipeline-track">
          <div className="pipeline-glow" ref={pipelineGlowRef}></div>
        </div>

        {timelineData.map((item, i) => (
          <div className="card-perspective-wrapper" key={item.id}>
            {/* The SVG Pulse Node */}
            <div className={`node-pulse ${activeNodes[i] ? 'active' : ''}`} id={`node-${i}`}></div>
            
            <div 
              className="timeline-card" 
              ref={el => { cardsRef.current[i] = el; }}
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
            >
              {/* Background Number */}
              <div className={`card-bg-number ${activeNodes[i] ? 'active' : ''}`}>
                <ScrambleText text={item.id} active={activeNodes[i]} />
              </div>

              {/* Foreground Content */}
              <div className="card-content">
                <div className="hover-glow-layer"></div>
                <h3 className="card-title">{item.role}</h3>
                <p className="card-company">{item.company}</p>
                <div className="card-date">{item.date}</div>
                <div className="card-desc">
                  {item.desc.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
