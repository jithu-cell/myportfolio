import { useEffect, useRef, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import Navigation from './components/Navigation';

// Lazy-load below-the-fold components to reduce initial JS bundle size and boost page performance
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const SkillCloud = lazy(() => import('./components/SkillCloud'));
const Services = lazy(() => import('./components/Services'));
const Projects = lazy(() => import('./components/Projects'));
const Footer = lazy(() => import('./components/Footer'));

const LoadingFallback = () => <div style={{ height: '25vh', background: 'transparent' }} />;

function App() {
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Interactive Canvas / Background Effect (Mouse Glow)
    const moveGlow = (e: MouseEvent) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.animate(
          { transform: `translate(${e.clientX - 300}px, ${e.clientY - 300}px)` },
          { duration: 1200, fill: "forwards", easing: "ease-out" }
        );
      }
    };
    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  // Highly robust Intersection Observer for scroll reveals (handles dynamic loads and browser compatibility)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30px 0px -30px 0px', // slight inset to guarantee visibility on reveal
      threshold: 0.05,
    };

    const setupObserver = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      const sections = document.querySelectorAll('.reveal-section');
      sections.forEach(sec => {
        if (!sec.classList.contains('is-visible')) {
          observer.observe(sec);
        }
      });

      return observer;
    };

    let observer = setupObserver();

    // Re-check elements periodically to handle dynamic chunk hydration and slow network load events
    const recheckInterval = setInterval(() => {
      const unrevealedSections = document.querySelectorAll('.reveal-section:not(.is-visible)');
      if (unrevealedSections.length > 0) {
        unrevealedSections.forEach(sec => observer.observe(sec));
      } else {
        clearInterval(recheckInterval);
      }
    }, 500);

    const handleLoad = () => {
      observer.disconnect();
      observer = setupObserver();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      observer.disconnect();
      clearInterval(recheckInterval);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05,
      wheelMultiplier: 0.8,
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Smooth scroll to anchor links using Lenis physics
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetElement = document.querySelector(href) as HTMLElement | null;
          if (targetElement) {
            lenis.scrollTo(targetElement, { offset: -80 });
          }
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
        <Suspense fallback={<LoadingFallback />}>
          <About />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <SkillCloud />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Services />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Projects />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
