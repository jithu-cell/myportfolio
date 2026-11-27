import { useEffect, useState, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Navigation from './components/Navigation';

gsap.registerPlugin(ScrollTrigger);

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

    const ro = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    ro.observe(document.body);

    return () => { io.disconnect(); mo.disconnect(); ro.disconnect(); };
  }, []);

  // Lenis smooth scroll — properly bridged to GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1.0,
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // ── Critical: bridge Lenis virtual scroll position into GSAP ──
    // Without this, ScrollTrigger reads raw window.scrollY which
    // doesn't match Lenis's eased position → pins & scrubs break.
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Use GSAP's own ticker so Lenis and GSAP share the same rAF loop
    const lenisRaf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);

    // ── scrollerProxy: teach ScrollTrigger how to read Lenis's position ──
    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value?: number) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: document.documentElement.style.transform ? 'transform' : 'fixed',
    });

    // After proxy is set, refresh all ScrollTrigger instances
    ScrollTrigger.addEventListener('refresh', () => lenis.resize());
    ScrollTrigger.refresh();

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
      gsap.ticker.remove(lenisRaf);
      ScrollTrigger.clearScrollMemory();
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
