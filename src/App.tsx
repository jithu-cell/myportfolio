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

  // Robust scroll-reveal: IntersectionObserver + MutationObserver to catch lazy-loaded chunks
  useEffect(() => {
    const intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          intersectionObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -20px 0px',
      threshold: 0.01,
    });

    // Observe all currently present reveal sections
    const observeAll = () => {
      document.querySelectorAll('.reveal-section:not(.is-visible)').forEach(sec => {
        intersectionObserver.observe(sec);
      });
    };

    observeAll();

    // Use MutationObserver to instantly detect when lazy-loaded components mount new .reveal-section elements
    const mutationObserver = new MutationObserver((mutations) => {
      let hasNewSections = false;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            if (node.classList?.contains('reveal-section') || node.querySelector?.('.reveal-section')) {
              hasNewSections = true;
              break;
            }
          }
        }
        if (hasNewSections) break;
      }
      if (hasNewSections) {
        observeAll();
      }
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1.0,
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
