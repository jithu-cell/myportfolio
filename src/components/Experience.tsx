import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import './Experience.css';

const RESUME_URL = 'https://drive.google.com/file/d/1PBT472y8O0wqa9U3V9Sqlkro8_BwVQtO/view?usp=sharing';

const chapters = [
  {
    numeral: 'I',
    kind: 'Experience · Kannur',
    role: 'Technical Support Executive',
    company: 'Progbiz Private Limited',
    date: 'Jul 2026 — Present',
    points: [
      'Provide ERP/CRM application support, troubleshooting functional issues and assisting users with business workflows.',
      'Identify, document, and analyze bugs and functional issues, coordinating with developers for resolution.',
      'Test and validate bug fixes, features, and integrations before deployment and customer confirmation.',
      'Collaborate with customers and development teams to translate business requirements into practical product solutions.',
    ],
  },
  {
    numeral: 'II',
    kind: 'Experience',
    role: 'Cloud Intern',
    company: 'Febno Technologies',
    date: 'Jan — Apr 2026',
    notes: [
      'Deployed multi-tier applications, managed AWS storage clusters, and implemented Azure virtual networking schemas under enterprise-grade SLA targets.',
    ],
  },
  {
    numeral: 'III',
    kind: 'Training',
    role: 'Skill Diploma in Cloud Computing',
    company: 'Techno Dot Academy of R&D&I',
    date: 'Oct 2025 — Apr 2026',
    notes: [
      'Advanced training in server administration, Docker deployments, Kubernetes cluster scaling, and infrastructure automating scripts.',
    ],
  },
  {
    numeral: 'IV',
    kind: 'Education',
    role: 'Bachelor of Computer Applications',
    company: 'Bengaluru City University',
    date: '2022 — 2025',
    notes: [
      'Acquired core foundations in cloud paradigms, computational logic, object-oriented python structures, and relational database queries.',
    ],
  },
  {
    numeral: 'V',
    kind: 'Certifications',
    role: 'Certifications',
    company: 'Infosec & Forage',
    date: '2024',
    list: [
      { title: 'Advanced Python Security', by: 'Infosec' },
      { title: 'Enterprise Cloud Cybersecurity Simulation', by: 'Forage' },
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

type ExperienceProps = { onClose: () => void };

const Experience = ({ onClose }: ExperienceProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Buttery smooth scrolling inside the panel. Wheel and trackpad get eased;
  // touch keeps the phone's native momentum, which already feels smooth.
  useEffect(() => {
    if (reduce || !scrollRef.current || !pageRef.current) return;

    const lenis = new Lenis({
      wrapper: scrollRef.current,
      content: pageRef.current,
      lerp: 0.085,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    });

    let rafId = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduce]);

  // Escape closes the story; focus starts on the close control for keyboard users
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Gentle rise-in as each block scrolls into view inside the panel
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -8% 0px' },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  const rule = (delay = 0) => ({
    initial: reduce ? false : { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true },
    transition: { duration: 1.2, ease: EASE, delay },
  });

  return (
    <div className="story" role="dialog" aria-modal="true" aria-labelledby="story-title">
      {/* Running head */}
      <header className="story-runhead">
        <span className="story-runhead__left">Jithu Saji — A Profile</span>
        <span className="story-runhead__mid">Vol. I · Cloud &amp; DevOps</span>
        <button ref={closeRef} type="button" className="story-close" onClick={onClose}>
          <span>Close</span>
          <span className="story-close__x" aria-hidden="true">×</span>
        </button>
      </header>

      {/* data-lenis-prevent keeps the page's own smooth scroll from also moving behind the panel */}
      <div className="story-scroll" ref={scrollRef} data-lenis-prevent="true">
        <article className="story-page" ref={pageRef}>
          {/* Masthead */}
          <section className="story-masthead">
            <motion.p className="story-kicker" {...rise(0.35)}>
              <span>No. 01</span>
              <span className="story-kicker__dot" aria-hidden="true" />
              <span>Notes on a career in the cloud</span>
            </motion.p>
            <motion.h1 id="story-title" className="story-title" {...rise(0.45)}>
              My <em>Story</em>
            </motion.h1>
            <motion.div className="story-rule story-rule--double" {...rule(0.6)} />
          </section>

          {/* Opening spread */}
          <section className="story-opening">
            <motion.figure className="story-figure" {...rise(0.55)}>
              <div className="story-figure__frame">
                <img src="/images/herosection/jithu%20linkidin%20image.jpeg" alt="Portrait of Jithu Saji" loading="lazy" />
              </div>
              <figcaption>
                <span>Fig. 1</span> Jithu Saji, Cloud &amp; DevOps Engineer — Kannur, India.
              </figcaption>
            </motion.figure>

            <div className="story-lede">
              <motion.p className="story-dropcap" {...rise(0.65)}>
                With experience gained through cloud projects and industry internship exposure, I have worked on
                deploying cloud-native applications, managing virtualized environments, automating infrastructure,
                and developing AI-powered solutions on Azure and AWS.
              </motion.p>
              <motion.p {...rise(0.75)}>
                My technical expertise includes Linux administration, Docker, Kubernetes, Python, cloud networking,
                and CI/CD automation.
              </motion.p>
              <motion.blockquote className="story-quote" {...rise(0.85)}>
                <p>“I am committed to continuous learning and enjoy solving complex technical challenges.”</p>
              </motion.blockquote>
            </div>
          </section>

          {/* Chapters */}
          <section className="story-chapters" aria-label="Career chapters">
            <motion.div className="story-section-head" {...rise()}>
              <h2>The Chapters</h2>
              <span>{chapters.length} entries · 2022 — Present</span>
            </motion.div>
            <motion.div className="story-rule" {...rule()} />

            <ol className="story-ledger">
              {chapters.map((c) => (
                <motion.li key={c.numeral} className="story-entry" {...rise()}>
                  <div className="story-entry__meta">
                    <span className="story-entry__numeral">{c.numeral}.</span>
                    <span className="story-entry__date">{c.date}</span>
                    <span className="story-entry__kind">{c.kind}</span>
                  </div>

                  <div className="story-entry__head">
                    <h3>{c.role}</h3>
                    <p className="story-entry__company">{c.company}</p>
                  </div>

                  <div className="story-entry__body">
                    {c.notes?.map((n) => <p key={n}>{n}</p>)}
                    {c.points && (
                      <ul className="story-points">
                        {c.points.map((pt) => <li key={pt}>{pt}</li>)}
                      </ul>
                    )}
                    {c.list && (
                      <ul className="story-certs">
                        {c.list.map((item) => (
                          <li key={item.title}>
                            <span className="story-certs__title">{item.title}</span>
                            <span className="story-certs__leader" aria-hidden="true" />
                            <span className="story-certs__by">{item.by}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.li>
              ))}
            </ol>
          </section>

          {/* Colophon */}
          <motion.footer className="story-colophon" {...rise()}>
            <span className="story-fin">Fin.</span>
            <p>To be continued — the next chapter is still being written.</p>
            <div className="story-actions">
              <button type="button" className="story-btn story-btn--ghost" onClick={onClose}>
                <span aria-hidden="true">←</span> Back to the site
              </button>
              <a className="story-btn story-btn--solid" href={RESUME_URL} target="_blank" rel="noreferrer">
                Read the résumé <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.footer>
        </article>
      </div>
    </div>
  );
};

export default Experience;
