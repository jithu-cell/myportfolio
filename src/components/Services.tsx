import { useCallback, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { SERVICES } from './services/servicesData';
import { useGravitySandbox } from './services/useGravitySandbox';
import type { CardRect } from './services/useGravitySandbox';
import ServiceOverlay from './services/ServiceOverlay';
import './Services.css';

const WIRE = SERVICES.map((s) => (s.solid ? '#000000' : s.glow));

/**
 * SERVICES — scroll-driven card drop.
 *
 * DOM stays flat: one section → one arena → the heading, absolutely-positioned cards and one canvas.
 * The section pins while you scroll; `useGravitySandbox` drops the cards one by one into a tidy grid
 * (two columns on phones) in step with the scroll. React only renders and owns the full-screen overlay.
 */
const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [active, setActive] = useState<{ i: number; rect: CardRect } | null>(null);

  const apiRef = useGravitySandbox(
    { section: sectionRef, arena: arenaRef, title: titleRef, canvas: canvasRef, cards: cardRefs },
    { wire: WIRE, onOpen: (i, rect) => setActive({ i, rect }) },
  );

  const activeIndex = active?.i;
  const getRect = useCallback(
    () => (activeIndex === undefined ? null : (apiRef.current?.getRect(activeIndex) ?? null)),
    [activeIndex, apiRef],
  );

  const handleClosed = useCallback(() => {
    if (activeIndex !== undefined) apiRef.current?.release(activeIndex); // reveal the card + drop it back in
    setActive(null);
  }, [activeIndex, apiRef]);

  return (
    <section className="section-services" id="services" ref={sectionRef}>
      <div className="svc-arena" ref={arenaRef}>
        <header className="svc-header-fm">
          <p className="svc-eyebrow-fm">What I do</p>
          <h2 className="services-title-fm" ref={titleRef}>
            SERVICES<span className="svc-dot-fm">.</span>
          </h2>
          <p className="svc-hint">Scroll to drop · click a block to explore</p>
        </header>

        {SERVICES.map((svc, i) => (
          <div
            key={svc.index}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={`svc-card-fm${svc.solid ? ' svc-card-fm--solid' : ''}`}
            style={{ '--glow': svc.glow } as CSSProperties}
            data-card={i}
            role="button"
            tabIndex={0}
            aria-label={`${svc.title} — open details`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                apiRef.current?.open(i);
              }
            }}
          >
            <div className="svc-card-top-fm">
              <span className="svc-num-fm">{svc.index}</span>
              <svc.Icon className="svc-icon-fm" strokeWidth={1.5} />
            </div>
            <h3 className="svc-card-title-fm">{svc.title}</h3>
          </div>
        ))}

        <canvas className="svc-wire" ref={canvasRef} aria-hidden="true" />
      </div>

      {active && (
        <ServiceOverlay
          service={SERVICES[active.i]}
          from={active.rect}
          getRect={getRect}
          onClosed={handleClosed}
        />
      )}
    </section>
  );
};

export default Services;
