import { useEffect, useRef, useState } from 'react';
import MarqueeComponent from 'react-fast-marquee';
import './Stats.css';

const Marquee = (MarqueeComponent as any).default || MarqueeComponent;

const stats = [
  { num: 4, suffix: '+', label: 'CLOUD PROJECTS' },
  { num: 10, suffix: '+', label: 'TECHNOLOGIES' },
  { num: 6, suffix: '', label: 'MONTHS EXPERIENCE' },
  { num: 5, suffix: '+', label: 'CERTIFICATIONS' },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="stat-num">
      {count}{suffix}
    </div>
  );
};

const Stats = () => {
  return (
    <section className="stats-section reveal-section">
      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-cell reveal-child" style={{ transitionDelay: `${0.1 * (i + 1)}s` }}>
            <AnimatedCounter target={s.num} suffix={s.suffix} />
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Full-width Marquee */}
      <div className="stats-marquee-band">
        <Marquee speed={80} gradient={false} autoFill={true}>
          <span className="marquee-text">AVAILABLE FOR WORK</span>
          <span className="marquee-star">★</span>
          <span className="marquee-text">CLOUD ENGINEER</span>
          <span className="marquee-star">★</span>
          <span className="marquee-text">DEVOPS SPECIALIST</span>
          <span className="marquee-star">★</span>
          <span className="marquee-text">INFRASTRUCTURE ARCHITECT</span>
          <span className="marquee-star">★</span>
        </Marquee>
      </div>
    </section>
  );
};

export default Stats;
