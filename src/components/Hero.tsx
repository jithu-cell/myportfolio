import { useEffect, useRef, useState, useLayoutEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

// --- Scramble Text Component ---
const ScrambleText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";
  
  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(text.split("").map((_, index) => {
        if (index < iteration) return text[index];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(""));
      
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
  };
  
  return <span onMouseEnter={scramble} onClick={scramble} className="scramble-span">{displayText}</span>;
};

// --- Award-Winning WebGL Background ---
// CyberWave: A sliding dynamic topographic wireframe mesh
const CyberWave = ({ scrollData }: { scrollData: React.MutableRefObject<{ progress: number }> }) => {
  const mesh = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!mesh.current) return;
    const time = state.clock.getElapsedTime();
    const scroll = scrollData.current.progress;
    
    const geom = mesh.current.geometry as THREE.PlaneGeometry;
    const posAttr = geom.attributes.position;
    
    // Faster time factor for continuous sliding
    const slideTime = time * 2.5; 
    
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      
      // Dynamic topographic noise wave
      // As scroll increases, flatten the wave (order from chaos)
      const amplitude = THREE.MathUtils.lerp(2, 0, scroll);
      
      const z = Math.sin(x * 0.3 + slideTime) * Math.cos(y * 0.3 + slideTime * 0.8) * amplitude;
      posAttr.setZ(i, z);
    }
    posAttr.needsUpdate = true;
    
    // Warp the mesh based on mouse position
    const targetRotX = -Math.PI / 2.5 + state.pointer.y * 0.2;
    const targetRotY = state.pointer.x * 0.2;
    
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, targetRotX, 0.05);
    mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, targetRotY, 0.05);
  });

  return (
    <mesh ref={mesh} position={[0, -2, -5]}>
      <planeGeometry args={[60, 60, 80, 80]} />
      <meshBasicMaterial 
        color="#DFFF00" 
        wireframe={true}
        transparent={true}
        opacity={0.25}
      />
    </mesh>
  );
};

// DataParticles: Floating ambient digital particles
const DataParticles = ({ scrollData }: { scrollData: React.MutableRefObject<{ progress: number }> }) => {
  const points = useRef<THREE.Points>(null);
  const count = 700;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = Math.random() * 20 - 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const time = state.clock.getElapsedTime();
    const scroll = scrollData.current.progress;
    
    points.current.rotation.y = time * 0.05;
    points.current.rotation.x = time * 0.02;
    
    // Explode outward and fade out on scroll
    points.current.scale.x = THREE.MathUtils.lerp(1, 5, scroll);
    points.current.scale.y = THREE.MathUtils.lerp(1, 5, scroll);
    points.current.scale.z = THREE.MathUtils.lerp(1, 5, scroll);
    (points.current.material as THREE.PointsMaterial).opacity = THREE.MathUtils.lerp(0.8, 0, scroll);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#ffffff" transparent opacity={0.8} />
    </points>
  );
};


// --- Main Hero Component ---
const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // GSAP Refs
  const textNameRef = useRef<HTMLSpanElement>(null);
  const textCloudRef = useRef<HTMLSpanElement>(null);
  const textEngineerRef = useRef<HTMLSpanElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollData = useRef({ progress: 0 });

  // Loader states
  const [isLoaded, setIsLoaded] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const showLoader = !isLoaded || !minTimeElapsed;

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    if (showLoader) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => { document.body.classList.remove('no-scroll'); };
  }, [showLoader]);

  useEffect(() => {
    if (showLoader && videoRef.current) {
      const v = videoRef.current;
      v.defaultMuted = true;
      v.muted = true;
      v.playsInline = true;
      const attemptPlay = () => {
        const p = v.play();
        if (p !== undefined) p.catch(() => {});
      };
      attemptPlay();
      v.addEventListener('canplay', attemptPlay);
      v.addEventListener('loadeddata', attemptPlay);
      return () => {
        v.removeEventListener('canplay', attemptPlay);
        v.removeEventListener('loadeddata', attemptPlay);
      };
    }
  }, [showLoader]);

  useEffect(() => {
    const start = Date.now();
    const dur = 3000;
    const iv = setInterval(() => {
      const elapsed = Date.now() - start;
      if (elapsed >= dur) { setMinTimeElapsed(true); clearInterval(iv); }
    }, 30);
    const t = setTimeout(() => setIsLoaded(true), 2000);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, []);

  // GSAP 4K Explode Animation
  useLayoutEffect(() => {
    if (showLoader) return;
    
    // Phones scroll with the thumb, so a shorter pin keeps the flow moving
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scrollRef.current,
          start: "top top",
          end: isMobile ? "+=160%" : "+=300%", // viewports of scrolling
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            scrollData.current.progress = self.progress;
          }
        }
      });
      
      // Set initial state for elegant photo reveal
      gsap.set(photoRef.current, {
        xPercent: -50,
        yPercent: -50,
        scale: 0.75,
        y: isMobile ? 60 : 100,
        clipPath: "inset(0% 50% 0% 50%)",
        opacity: 0
      });
      
      // Set initial state for crazy subtitle fade-in
      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 50,
        scale: 0.5,
        filter: "blur(10px)"
      });

      // Explode the typography left/right/left
      tl.to(textNameRef.current, { x: "-100vw", opacity: 0, ease: "power2.inOut" }, 0)
        .to(textCloudRef.current, { x: "100vw", opacity: 0, ease: "power2.inOut" }, 0)
        .to(textEngineerRef.current, { x: "-100vw", opacity: 0, ease: "power2.inOut" }, 0)
        // Image pop-up (between 10% and 60% of timeline duration)
        .to(photoRef.current, {
          scale: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          ease: "power4.out"
        }, 0.1)
        // Crazy Subtitle Fade-In
        .to(subtitleRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          ease: "back.out(2.5)" // Extreme elastic pop
        }, 0.15); // Slightly offset from photo for impact
        
    }, containerRef);
    
    return () => ctx.revert();
  }, [showLoader]);

  return (
    <div id="home" className="brutalist-hero-wrapper" ref={containerRef}>
      
      {!showLoader && (
        <div className="gsap-scroll-container" ref={scrollRef}>
          
          {/* Layer 0: WebGL Dynamic Flow Background */}
          <div className="webgl-bg-layer">
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
              <CyberWave scrollData={scrollData} />
              <DataParticles scrollData={scrollData} />
            </Canvas>
          </div>
          

          
          {/* Layer 1: Exploding Typography */}
          <div className="hero-content-layer">
            
            <div className="hero-massive-text">
              <span className="huge-text fill-text split-left" ref={textNameRef}>
                JITHU SAJI
              </span>
              <span className="huge-text stroke-text split-right" ref={textCloudRef}>
                CLOUD +{' '}<br className="hero-mobile-br" />TECHNICAL SUPPORT
              </span>
              <span className="huge-text fill-text split-left text-lime" ref={textEngineerRef}>
                ENGINEER
              </span>
            </div>

            <img 
              ref={photoRef} 
              src="/images/herosection/jithu%20linkidin%20image.jpeg" 
              alt="Jithu Saji" 
              className="hero-elegant-photo" 
            />

            <div className="hero-subtitle" ref={subtitleRef}>
              I'm a Cloud & Technical Support Engineer passionate about <ScrambleText text="AUTOMATION" />.
            </div>
            
          </div>
        </div>
      )}

      {/* Legacy Perfect Loader */}
      {showLoader && (
        <div className="hero-loader">
          <video
            ref={videoRef}
            className="loader-video"
            src="/video/loading_page_video.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={(e) => {
              e.currentTarget.muted = true;
              e.currentTarget.play().catch(() => {});
            }}
          />
          <div className="loader-darken" />
        </div>
      )}
    </div>
  );
};

export default Hero;
