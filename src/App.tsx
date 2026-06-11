import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import SkillCloud from './components/SkillCloud';
import Services from './components/Services';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Navigation from './components/Navigation';

function App() {
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Interactive Canvas / Background Effect (Mouse Glow)
    const moveGlow = (e: MouseEvent) => {
      if (cursorGlowRef.current) {
        // Use requestAnimationFrame for smooth native performance
        cursorGlowRef.current.animate(
          { transform: `translate(${e.clientX - 300}px, ${e.clientY - 300}px)` },
          { duration: 1200, fill: "forwards", easing: "ease-out" }
        );
      }
    };
    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  // Intersection Observer for scroll reveals
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15, // Trigger when 15% of the section is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // If you want them to hide and reveal again when scrolling up/down, remove the unobserve
          // For a premium portfolio, usually we want them to stay visible once revealed:
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('.reveal-section');
    sections.forEach(sec => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5, 
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Smooth scroll to anchor links using Lenis physics
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Find closest anchor in case children (like spans) were clicked
      const anchor = target.closest('a');
      if (!anchor) return;
      
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
          lenis.scrollTo(targetElement, { offset: -80 });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <>
      <div className="bg-effects">
        <div ref={cursorGlowRef} className="mouse-glow"></div>
        <div className="bg-grid"></div>
        <div className="bg-vignette"></div>
        <div className="bg-grain"></div>
      </div>

      <Navigation />

      <main>
        <Hero />
        <About />
        <Experience />
        <SkillCloud />
        <Services />
        <Projects />
      </main>

      <Footer />
    </>
  );
}

export default App;
