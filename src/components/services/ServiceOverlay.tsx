import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { animate, motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { X } from 'lucide-react';
import type { ServiceItem } from './servicesData';
import type { CardRect } from './useGravitySandbox';
import ServiceDiagram from './ServiceDiagram';

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const CLIP_FULL = 'inset(0px 0px 0px 0px round 0px)';

/** clip-path that exactly matches a card's rect, so the overlay "grows" out of the card. */
const clipFor = (r: CardRect) => {
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  return `inset(${r.top}px ${vw - r.left - r.width}px ${vh - r.top - r.height}px ${r.left}px round ${r.radius}px)`;
};

const bodyVariants: Variants = {
  hidden: { opacity: 0 },
  in: { opacity: 1, transition: { delayChildren: 0.42, staggerChildren: 0.1 } },
  out: { opacity: 0, transition: { duration: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  in: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
  out: { opacity: 0, y: 12, transition: { duration: 0.15 } },
};

interface Props {
  service: ServiceItem;
  /** Rect of the card at the moment it was clicked. */
  from: CardRect;
  /** Fresh rect of the card (page may have scrolled meanwhile). */
  getRect: () => CardRect | null;
  /** Called once the overlay has shrunk back onto the card. */
  onClosed: () => void;
}

export default function ServiceOverlay({ service, from, getRect, onClosed }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();

  // Grow out of the card: clip-path starts as the card's rectangle and expands to the full viewport.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    el.style.clipPath = clipFor(from);
    const controls = animate(el, { clipPath: CLIP_FULL }, { duration: reduced ? 0.01 : 0.8, ease: EASE });
    closeBtnRef.current?.focus({ preventScroll: true });
    return () => controls.stop();
  }, [from, reduced]);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const el = rootRef.current;
    if (!el) {
      onClosed();
      return;
    }
    const target = getRect() ?? from;
    animate(el, { clipPath: clipFor(target) }, { duration: reduced ? 0.01 : 0.65, ease: EASE }).then(onClosed);
  }, [from, getRect, onClosed, reduced]);

  // Esc to close + keep Tab focus inside the dialog
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !rootRef.current) return;
      const focusables = rootRef.current.querySelectorAll<HTMLElement>('button, [tabindex="0"]');
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  const { Icon } = service;

  return createPortal(
    <div
      ref={rootRef}
      className={`svc-ov${service.solid ? ' svc-ov--solid' : ''}`}
      style={service.solid ? undefined : ({ '--ov-accent': service.glow } as CSSProperties)}
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
      data-lenis-prevent
    >
      <motion.button
        ref={closeBtnRef}
        type="button"
        className="svc-ov-close"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={{ delay: closing ? 0 : 0.5, duration: 0.2 }}
      >
        Close <X size={18} strokeWidth={2.2} />
      </motion.button>

      <motion.div className="svc-ov-inner" variants={bodyVariants} initial="hidden" animate={closing ? 'out' : 'in'}>
        <div className="svc-ov-copy">
          <motion.div className="svc-ov-meta" variants={itemVariants}>
            <span className="svc-ov-num">{service.index}</span>
            <Icon className="svc-ov-icon" size={40} strokeWidth={1.4} />
          </motion.div>
          <motion.h3 className="svc-ov-title" variants={itemVariants}>
            {service.title}
          </motion.h3>
          <motion.p className="svc-ov-desc" variants={itemVariants}>
            {service.description}
          </motion.p>
        </div>

        <motion.div className="svc-ov-visual" variants={itemVariants}>
          <ServiceDiagram id={service.index} />
        </motion.div>
      </motion.div>
    </div>,
    document.body,
  );
}
