import { useState, useRef, useEffect } from 'react';
import { Cpu, Server, Zap, Layers, X } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Matter from 'matter-js';
import './Services.css';

const services = [
  { 
    title: "DEVOPS & AUTOMATION", 
    icon: <Cpu size={48} strokeWidth={1.5} />, 
    description: "Streamline software delivery through CI/CD pipelines, Infrastructure as Code (Terraform), and automated deployment workflows that improve reliability and development speed. Experience zero-downtime deployments with immutable infrastructure patterns." 
  },
  { 
    title: "APPLICATION DEPLOYMENT", 
    icon: <Server size={48} strokeWidth={1.5} />, 
    description: "Deploy and manage websites, APIs, and cloud-native applications with SSL configuration, domain management, monitoring, and production-ready hosting environments. Full lifecycle management from staging to production environments." 
  },
  { 
    title: "SERVERLESS SOLUTIONS", 
    icon: <Zap size={48} strokeWidth={1.5} />, 
    description: "Developing cost-effective serverless applications using AWS Lambda and Azure Functions for scalable cloud operations. Event-driven architectures that scale infinitely while maintaining sub-millisecond response times." 
  },
  { 
    title: "CONTAINERIZATION", 
    icon: <Layers size={48} strokeWidth={1.5} />, 
    description: "Containerize applications using Docker and deploy them with Kubernetes to ensure scalability, portability, high availability, and efficient resource utilization. Secure, isolated execution environments across any cloud provider." 
  }
];

const Services = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const hasSpawned = useRef(false);
  
  const isInView = useInView(containerRef, { margin: "-20%" });
  const [activeService, setActiveService] = useState<number | null>(null);
  
  // To detect clicks vs drags, including tap time!
  const mouseDragState = useRef({ isDragging: false, startX: 0, startY: 0, startTime: 0 });

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;
    
    // Disable physics engine completely on mobile for a cleaner native scroll experience
    if (window.innerWidth <= 900) return;
    
    // 1. Setup Matter.js Engine
    const engine = Matter.Engine.create();
    engineRef.current = engine;
    
    // Tune gravity for heavy glass feel
    engine.gravity.y = 1.2; 
    
    const renderWidth = containerRef.current.clientWidth;
    const renderHeight = containerRef.current.clientHeight;

    // 2. Create Boundaries (Floor, Left, Right, and a delayed Ceiling)
    // Using 2000px thick walls to completely eliminate high-speed tunneling glitches!
    const wallOptions = { isStatic: true, friction: 0.1, restitution: 0.2 };
    const floor = Matter.Bodies.rectangle(renderWidth / 2, renderHeight + 1000, renderWidth * 4, 2000, wallOptions);
    const leftWall = Matter.Bodies.rectangle(-1000, renderHeight / 2, 2000, renderHeight * 4, wallOptions);
    const rightWall = Matter.Bodies.rectangle(renderWidth + 1000, renderHeight / 2, 2000, renderHeight * 4, wallOptions);
    const ceiling = Matter.Bodies.rectangle(renderWidth / 2, -1000, renderWidth * 4, 2000, wallOptions);

    // 3. Create Title Collision Box (so boxes bounce off the text)
    const titleBounds = titleRef.current.getBoundingClientRect();
    const containerBounds = containerRef.current.getBoundingClientRect();
    const tWidth = titleBounds.width;
    const tHeight = titleBounds.height;
    // Relative coordinates inside the container
    const tX = (titleBounds.left - containerBounds.left) + (tWidth / 2);
    const tY = (titleBounds.top - containerBounds.top) + (tHeight / 2);
    
    const titleBody = Matter.Bodies.rectangle(tX, tY, tWidth * 0.9, tHeight * 0.8, { 
      isStatic: true,
      restitution: 0.6 // Bouncy text!
    });

    Matter.World.add(engine.world, [floor, leftWall, rightWall, titleBody]);

    // Seal the box! Add the ceiling after 2 seconds to let the cards fall in first
    const ceilingTimer = setTimeout(() => {
      if (engineRef.current) {
        Matter.World.add(engineRef.current.world, ceiling);
      }
    }, 2000);

    // 4. Create Mouse Constraint for Throwing
    const mouse = Matter.Mouse.create(containerRef.current);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Matter.World.add(engine.world, mouseConstraint);
    
    // 5. DOM Sync Loop
    Matter.Events.on(engine, 'afterUpdate', () => {
      engine.world.bodies.forEach(body => {
        if (body.label.startsWith('card-')) {
          const index = parseInt(body.label.split('-')[1]);
          const domElement = cardsRef.current[index];
          if (domElement) {
            // Matter.js body coordinates are centered. We translate by subtracting half width/height
            // Card dimensions from CSS: 320x380 (desktop) or 260x320 (mobile)
            const isMobile = window.innerWidth <= 900;
            const cW = isMobile ? 260 : 320;
            const cH = isMobile ? 320 : 380;
            
            const x = body.position.x - (cW / 2);
            const y = body.position.y - (cH / 2);
            domElement.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;

            // Ultimate Failsafe: If a card glitches out of bounds, teleport it back to the center!
            if (
              body.position.y > renderHeight + 300 || 
              body.position.y < -300 || 
              body.position.x < -300 || 
              body.position.x > renderWidth + 300
            ) {
              Matter.Body.setPosition(body, { x: renderWidth / 2, y: renderHeight / 2 });
              Matter.Body.setVelocity(body, { x: 0, y: 0 });
            }
          }
        }
      });
    });

    // (Native React DOM events now handle tapping to completely bypass Matter.js raycasting bugs)

    // Start Engine
    const runner = Matter.Runner.create();
    runnerRef.current = runner;
    Matter.Runner.run(runner, engine);

    const mouseAny = mouse as any;
    if (mouseAny.mousewheel) {
      mouse.element.removeEventListener("mousewheel", mouseAny.mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", mouseAny.mousewheel);
    }

    return () => {
      clearTimeout(ceilingTimer);
      hasSpawned.current = false;
      Matter.Render.stop(engine as any);
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      if (engineRef.current) Matter.World.clear(engineRef.current.world, false);
    };
  }, []);

  // 6. Spawn the cards sequentially when in view (Desktop only)
  useEffect(() => {
    if (window.innerWidth <= 900) return;

    if (isInView && !hasSpawned.current && engineRef.current && containerRef.current) {
      hasSpawned.current = true;
      const engine = engineRef.current;
      const renderWidth = containerRef.current.clientWidth;
      
      const isMobile = window.innerWidth <= 900;
      const cW = isMobile ? 260 : 320;
      const cH = isMobile ? 320 : 380;

      services.forEach((_, i) => {
        setTimeout(() => {
          // Safely spawn within the screen bounds so they don't get stuck in the walls
          const minX = cW / 2 + 20;
          const maxX = renderWidth - (cW / 2) - 20;
          let x = (renderWidth / 5) * (i + 1);
          if (x < minX) x = minX;
          if (x > maxX) x = maxX;
          // Add a tiny random offset so perfectly stacked boxes still tumble
          x += (Math.random() * 20 - 10);
          const y = -400; // Above screen
          
          const cardBody = Matter.Bodies.rectangle(x, y, cW, cH, {
            label: `card-${i}`,
            restitution: 0.5, // Bouncy glass
            friction: 0.05,
            frictionAir: 0.02,
            density: 0.002,
            inertia: Infinity, // Prevents all rotation so text is always readable!
            angle: 0
          });
          
          Matter.World.add(engine.world, cardBody);
        }, i * 300); // 300ms stagger drop
      });
    }
  }, [isInView]);

  // Pause physics when portal is open
  useEffect(() => {
    if (runnerRef.current) {
      runnerRef.current.enabled = activeService === null;
    }
  }, [activeService]);

  return (
    <section className="section-services" id="services" ref={containerRef}>
      
      <div className="svc-header-container">
        <h2 className="services-title" ref={titleRef}>
          SERVICES<span style={{ color: '#DFFF00' }}>.</span>
        </h2>
      </div>

      <div className="svc-kinetic-wrapper">
        {services.map((svc, i) => (
          <div 
            key={i}
            className="svc-panel"
            data-index={i}
            ref={el => { cardsRef.current[i] = el; }}
            onPointerDown={(e) => {
              mouseDragState.current = {
                isDragging: false,
                startX: e.clientX,
                startY: e.clientY,
                startTime: Date.now()
              };
            }}
            onPointerUp={(e) => {
              const dx = Math.abs(e.clientX - mouseDragState.current.startX);
              const dy = Math.abs(e.clientY - mouseDragState.current.startY);
              const dt = Date.now() - mouseDragState.current.startTime;
              // Generous 40px touch wiggle room, 1000ms time limit
              if (dx < 40 && dy < 40 && dt < 1000) {
                setActiveService(i);
              }
            }}
          >
            <div className="svc-panel-inner">
              <div className="svc-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="svc-icon-wrapper">
                {svc.icon}
              </div>
              <h3 className="svc-title">{svc.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Full Screen Portal Overlay */}
      <AnimatePresence>
        {activeService !== null && (
          <motion.div 
            className="svc-portal-overlay"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          >
            <motion.div 
              className="svc-portal-card"
              data-index={activeService}
              layoutId={`card-${activeService}`}
              initial={{ scale: 0.8, y: 50, rotateX: 20 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <button 
                className="svc-portal-close" 
                onClick={() => setActiveService(null)}
              >
                <X size={32} />
              </button>
              
              <div className="svc-icon-wrapper" style={{ margin: 0 }}>
                {services[activeService].icon}
              </div>
              
              <h2 className="svc-portal-title">{services[activeService].title}</h2>
              <p className="svc-portal-desc">{services[activeService].description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </section>
  );
};

export default Services;
