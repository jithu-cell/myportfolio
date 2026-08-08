import { useEffect, useState, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import Hero from './components/Hero';
import Navigation from './components/Navigation';

const About = lazy(() => import('./components/About'));
const SkillCloud = lazy(() => import('./components/SkillCloud'));
const Features = lazy(() => import('./components/Features'));
const Services = lazy(() => import('./components/Services'));
const Projects = lazy(() => import('./components/Projects'));
const Stats = lazy(() => import('./components/Stats'));
const Footer = lazy(() => import('./components/Footer'));

const LoadingFallback = () => <div style={{ height: '25vh' }} />;

function App() {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Scroll reveal observer
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -20px 0px', threshold: 0.01 });

    const observeAll = () => {
      document.querySelectorAll('.reveal-section:not(.is-visible)').forEach(sec => io.observe(sec));
    };
    observeAll();

    const mo = new MutationObserver((mutations) => {
      let found = false;
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node instanceof HTMLElement && (node.classList?.contains('reveal-section') || node.querySelector?.('.reveal-section'))) {
            found = true; break;
          }
        }
        if (found) break;
      }
      if (found) observeAll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  // Lenis smooth scroll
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

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const el = document.querySelector(href) as HTMLElement | null;
          if (el) lenis.scrollTo(el, { offset: -80 });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  // Back-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX, transformOrigin: '0%' }} />



      <div className="noise-overlay" />

      <Navigation />

      <main>
        <Hero />
        <Suspense fallback={<LoadingFallback />}><About /></Suspense>
        <Suspense fallback={<LoadingFallback />}><SkillCloud /></Suspense>
        <Suspense fallback={<LoadingFallback />}><Features /></Suspense>
        <Suspense fallback={<LoadingFallback />}><Services /></Suspense>
        <Suspense fallback={<LoadingFallback />}><Projects /></Suspense>
        <Suspense fallback={<LoadingFallback />}><Stats /></Suspense>
      </main>

      <Suspense fallback={null}><Footer /></Suspense>

      {/* Back to Top */}
      <button
        className={`back-to-top ${showTopBtn ? 'back-to-top--visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >↑</button>
    </>
  );
}

export default App;
