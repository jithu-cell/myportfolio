import { useEffect, useRef } from 'react';
import type { MutableRefObject, RefObject } from 'react';
import { animate } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Tunables ─────────────────────────────────────────────── */
const FLOOR_PAD = 14; // minimum gap between the floor line and the section bottom
const MIN_ROW_CARD = 220; // narrower than this and a wide row gets cramped → fall back to two columns
const FLOOR_BIAS = 0.6; // where the cards' floor sits in the free space under the heading (0 top … 1 bottom)
const PLAY_SHARE = 0.85; // the drop plays over the first 85% of the pin; the row then holds
const SLICE = 0.34; // share of the drop timeline each card's own animation spans
const STAGGER = 0.22; // offset between consecutive cards (< SLICE, so drops overlap and flow)
const SMOOTHING = 0.14; // per-frame easing of playback toward the scroll position
const CLICK_MOVE_PX = 6;
const CLICK_MAX_MS = 400;
const CORNER = 0.069; // card corner radius as a fraction of card width (matches CSS 1.1u)
const ASPECT = 0.56; // card height / width

/** Per-card character for the fall: starting tilt and sideways drift (in card widths). */
const STYLE = [
  { tilt: -0.3, drift: -0.12 },
  { tilt: 0.24, drift: 0.1 },
  { tilt: -0.2, drift: -0.08 },
  { tilt: 0.28, drift: 0.14 },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
const easeInQuad = (t: number) => t * t;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/** Viewport-space rectangle of a card, used to morph the full-screen overlay. */
export interface CardRect {
  top: number;
  left: number;
  width: number;
  height: number;
  radius: number;
}

export interface SandboxApi {
  /** Current viewport rect of a card (cards are un-rotated while an overlay is open). */
  getRect: (i: number) => CardRect | null;
  /** Freeze the card, straighten it, then call `onOpen` with its rect. */
  open: (i: number) => void;
  /** Un-freeze a card and ease it back to wherever the scroll has it now. */
  release: (i: number) => void;
}

interface Refs {
  section: RefObject<HTMLElement | null>;
  arena: RefObject<HTMLDivElement | null>;
  title: RefObject<HTMLElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
  cards: MutableRefObject<(HTMLDivElement | null)[]>;
}

interface Options {
  /** Wireframe stroke colour per card. */
  wire: string[];
  onOpen: (i: number, rect: CardRect) => void;
}

interface Pose {
  x: number;
  y: number;
  a: number;
  /** 0..1 fade while the card enters below the heading. */
  o: number;
}

interface CardState {
  el: HTMLDivElement;
  live: boolean;
  frozen: boolean;
  /** Pose currently shown (what the scroll position maps to). */
  pose: Pose;
  /** Pose held while the card's overlay is open. */
  held: Pose | null;
  /** Last pose written to the DOM, to skip redundant style writes. */
  written: Pose;
}

interface Slot {
  /** Position in the drop sequence (bottom row first, so the grid still reads 01 02 / 03 04). */
  rank: number;
  /** Landing centre. */
  x: number;
  y: number;
  /** Where the fall begins (centre), just below the heading. */
  x0: number;
  y0: number;
}

/**
 * Scroll-driven card drop for the Services section.
 *
 * The section pins while you scroll. Each card fades in just below the heading, falls with a slight
 * tilt, lands with a small bounce and straightens into a tidy grid aligned to the heading: rows
 * of 4 (or 3 when there are more than four cards) on wide screens, two columns on narrow ones. Scrolling back reverses it. Clicking a landed card opens its
 * full-screen overlay.
 *
 * - Only `transform`/`opacity` are written per card; one <canvas> draws the wireframe overlay.
 * - Rendering happens only when the playback position actually changes.
 */
export function useGravitySandbox(refs: Refs, options: Options): MutableRefObject<SandboxApi | null> {
  const apiRef = useRef<SandboxApi | null>(null);
  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
  });

  useEffect(() => {
    const section = refs.section.current;
    const arena = refs.arena.current;
    const title = refs.title.current;
    const headerEl = title?.parentElement ?? null;
    const canvas = refs.canvas.current;
    const ctx = canvas?.getContext('2d');
    const els = refs.cards.current.filter((el): el is HTMLDivElement => el !== null);
    if (!section || !arena || !title || !headerEl || !canvas || !ctx || els.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = arena.clientWidth;
    let H = arena.clientHeight;
    let dims = { w: 200, h: 112 };
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let slots: Slot[] = [];
    let barrier = { x: 0, y: 0, w: 0, h: 0 }; // dashed outline around the heading
    let floorLine = 0; // y of the dashed floor the cards land on
    let ready = false;
    let target = reduced ? 1 : 0; // 0..1 from the scroll position
    let shown = -1; // playback position currently on screen

    const cards: CardState[] = els.map((el) => {
      el.dataset.state = 'idle';
      return {
        el,
        live: false,
        frozen: false,
        pose: { x: 0, y: 0, a: 0, o: 0 },
        held: null,
        written: { x: NaN, y: NaN, a: NaN, o: NaN },
      };
    });

    const sizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };

    /* ── Layout: card size + landing slots aligned to the heading's column ── */
    const layout = () => {
      const nW = arena.clientWidth;
      const nH = arena.clientHeight;
      if (nW === 0 || nH === 0) return;
      W = nW;
      H = nH;

      const ar = arena.getBoundingClientRect();
      const tr = title.getBoundingClientRect();
      const hr = headerEl.getBoundingClientRect();
      const pad = 6;
      barrier = { x: tr.left - ar.left - pad, y: tr.top - ar.top - pad, w: tr.width + pad * 2, h: tr.height + pad * 2 };

      // Content column: starts where the heading starts, mirrored on the right
      const left = hr.left - ar.left;
      const colW = W - left * 2;
      const gap = clamp(colW * 0.018, 12, 22);

      // Wide screens: up to 4 cards → one row of 4; more → rows of 3 (6 cards = 3 × 2).
      // Narrow screens fall back to two columns.
      const wideCols = cards.length <= 4 ? 4 : 3;
      const wideW = (colW - gap * (wideCols - 1)) / wideCols;
      const cols = wideW >= MIN_ROW_CARD ? wideCols : 2;
      const w = Math.round(cols === wideCols ? Math.min(wideW, 320) : Math.min((colW - gap) / 2, 300));
      const h = Math.round(w * ASPECT);
      dims = { w, h };

      // Centre the grid inside the column (matters once cards hit their max width)
      const gridW = cols * w + (cols - 1) * gap;
      const gx = left + (colW - gridW) / 2;
      // Sit the cards' floor in the free space under the heading rather than always at the very
      // bottom, so tall screens stay balanced instead of leaving a void between heading and cards.
      const rows = Math.ceil(cards.length / cols);
      const gridH = rows * h + (rows - 1) * gap;
      const stageTop = hr.bottom - ar.top + 48;
      const stageBottom = H - FLOOR_PAD;
      const floorY = Math.min(stageBottom, stageTop + gridH + Math.max(0, stageBottom - stageTop - gridH) * FLOOR_BIAS);
      floorLine = floorY;
      const startY = hr.bottom - ar.top + h / 2 + 18; // fall starts just under the heading block

      slots = cards.map((_, i) => {
        const col = i % cols;
        const fromFloor = rows - 1 - Math.floor(i / cols); // first cards read top-left, so they sit highest
        const x = gx + w / 2 + col * (w + gap);
        const y = floorY - h / 2 - fromFloor * (h + gap);
        const s = STYLE[i % STYLE.length];
        // lower rows drop first, so every card lands on something
        return { rank: fromFloor * cols + col, x, y, x0: x + s.drift * w, y0: Math.min(startY, y - h * 0.9) };
      });

      for (const c of cards) {
        c.el.style.width = `${w}px`;
        c.el.style.height = `${h}px`;
        c.el.style.setProperty('--u', `${w / 16}px`);
        c.written = { x: NaN, y: NaN, a: NaN, o: NaN }; // force a style write
      }

      sizeCanvas();
      ready = true;
      shown = -1; // redraw at the current scroll position
    };

    /* ── One card's pose at local time t (0 = not started, 1 = settled) ── */
    const poseAt = (i: number, t: number): Pose => {
      const s = slots[i];
      const { tilt } = STYLE[i % STYLE.length];
      const dist = s.y - s.y0;
      const bounce = clamp(dist * 0.07, 10, 30);
      const IMPACT = 0.6;

      let y: number;
      let a: number;
      if (t < IMPACT) {
        // gravity: accelerate into the landing, untwisting on the way down
        const u = t / IMPACT;
        y = s.y0 + dist * easeInQuad(u);
        a = tilt * (1 - easeOutCubic(u));
      } else if (t < 0.82) {
        // first bounce, with a small counter-tilt
        const u = (t - IMPACT) / (0.82 - IMPACT);
        y = s.y - bounce * Math.sin(Math.PI * u);
        a = -tilt * 0.14 * Math.sin(Math.PI * u);
      } else if (t < 0.94) {
        // tiny second bounce
        const u = (t - 0.82) / (0.94 - 0.82);
        y = s.y - bounce * 0.28 * Math.sin(Math.PI * u);
        a = tilt * 0.04 * Math.sin(Math.PI * u);
      } else {
        y = s.y;
        a = 0;
      }

      const x = s.x0 + (s.x - s.x0) * easeOutCubic(clamp(t / IMPACT, 0, 1));
      const o = clamp(t / 0.16, 0, 1);
      return { x, y, a, o };
    };

    /* ── Canvas wireframe ───────────────────────────────── */
    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;

      // static geometry: floor line + heading outline
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(0, floorLine);
      ctx.lineTo(W, floorLine);
      ctx.stroke();
      roundRect(barrier.x, barrier.y, barrier.w, barrier.h, 8);
      ctx.stroke();
      ctx.setLineDash([]);

      // card outlines + centre cross
      cards.forEach((c, i) => {
        if (!c.live) return;
        const p = c.held ?? c.pose;
        ctx.strokeStyle = optionsRef.current.wire[i] ?? '#dfff00';
        ctx.globalAlpha = 0.55 * p.o;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(c.held ? 0 : p.a);
        roundRect(-dims.w / 2, -dims.h / 2, dims.w, dims.h, dims.w * CORNER);
        ctx.stroke();
        ctx.restore();
        ctx.beginPath();
        ctx.moveTo(p.x - 4, p.y);
        ctx.lineTo(p.x + 4, p.y);
        ctx.moveTo(p.x, p.y - 4);
        ctx.lineTo(p.x, p.y + 4);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };

    /* ── Playback ───────────────────────────────────────── */
    const write = (c: CardState, p: Pose, straight = false) => {
      const w = c.written;
      const a = straight ? 0 : p.a;
      if (Math.abs(p.x - w.x) < 0.02 && Math.abs(p.y - w.y) < 0.02 && Math.abs(a - w.a) < 0.0005 && Math.abs(p.o - w.o) < 0.005) return;
      c.written = { x: p.x, y: p.y, a, o: p.o };
      c.el.style.transform = `translate3d(${(p.x - dims.w / 2).toFixed(2)}px,${(p.y - dims.h / 2).toFixed(2)}px,0) rotate(${a.toFixed(4)}rad)`;
      c.el.style.opacity = p.o >= 0.999 ? '' : p.o.toFixed(3);
    };

    const render = (progress: number) => {
      if (!ready) return;
      const q = clamp(progress / PLAY_SHARE, 0, 1);
      const span = STAGGER * (cards.length - 1) + SLICE; // timeline length in "card time"
      cards.forEach((c, i) => {
        const t = clamp((q * span - slots[i].rank * STAGGER) / SLICE, 0, 1);
        const live = t > 0;
        if (live !== c.live) {
          c.live = live;
          if (!c.frozen) c.el.dataset.state = live ? 'live' : 'idle';
        }
        c.pose = poseAt(i, t);
        if (live && !c.frozen) write(c, c.pose);
      });
      draw();
    };

    /* ── Scroll: pin the section and map scroll → playback ── */
    let trigger: ScrollTrigger | null = null;
    if (!reduced) {
      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        // a little more scroll when there are more cards, so each drop keeps the same pace
        end: () => `+=${Math.round(window.innerHeight * (W < 640 ? 1.2 : 1.5) * Math.max(1, (cards.length / 4) * 0.8))}`,
        pin: true,
        anticipatePin: 1,
        refreshPriority: -1, // measure after the hero's pin above it
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          target = self.progress;
        },
      });
    }

    let raf = 0;
    let visible = false;
    let paused = false; // true while a full-screen overlay is open

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || paused || !ready) return;
      const next = shown < 0 ? target : shown + (target - shown) * SMOOTHING;
      const settled = Math.abs(target - next) < 0.0004 ? target : next;
      if (settled === shown) return;
      shown = settled;
      render(shown);
    };

    /* ── Open / release (overlay hand-off) ──────────────── */
    const rectOf = (c: CardState): CardRect => {
      const ar = arena.getBoundingClientRect();
      const p = c.held ?? c.pose;
      return {
        left: ar.left + p.x - dims.w / 2,
        top: ar.top + p.y - dims.h / 2,
        width: dims.w,
        height: dims.h,
        radius: dims.w * CORNER,
      };
    };

    const open = (i: number) => {
      const c = cards[i];
      if (!c || !c.live || c.frozen) return;
      c.frozen = true;
      const held: Pose = { ...c.pose, o: 1 };
      c.held = held;

      const finish = () => {
        write(c, held, true);
        c.el.dataset.state = 'open';
        paused = true;
        draw();
        optionsRef.current.onOpen(i, rectOf(c));
      };
      if (reduced || Math.abs(c.pose.a) < 0.01) {
        finish();
        return;
      }
      // straighten the card, then hand over to the overlay
      animate(c.pose.a, 0, {
        duration: 0.18,
        ease: 'easeOut',
        onUpdate: (a) => write(c, { ...held, a }),
        onComplete: finish,
      });
    };

    const release = (i: number) => {
      const c = cards[i];
      if (!c || !c.held) return;
      paused = false;
      const from = c.held;
      c.el.dataset.state = c.live ? 'live' : 'idle';

      const done = () => {
        c.held = null;
        c.frozen = false;
        c.written = { x: NaN, y: NaN, a: NaN, o: NaN };
        write(c, c.pose);
        draw();
        c.el.focus({ preventScroll: true });
      };
      if (reduced) {
        done();
        return;
      }
      // ease from the straightened, held pose back to where the scroll has the card now
      animate(0, 1, {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (t) => {
          const to = c.pose;
          write(c, {
            x: from.x + (to.x - from.x) * t,
            y: from.y + (to.y - from.y) * t,
            a: to.a * t,
            o: from.o + (to.o - from.o) * t,
          });
        },
        onComplete: done,
      });
    };

    apiRef.current = {
      getRect: (i) => (cards[i] ? rectOf(cards[i]) : null),
      open,
      release,
    };

    /* ── Pointer: click (tap) a card to open it ─────────── */
    let press: { i: number; id: number; x: number; y: number; t: number } | null = null;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const el = (e.target as HTMLElement).closest<HTMLDivElement>('[data-card]');
      if (!el) return;
      press = { i: Number(el.dataset.card), id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
    };

    const onUp = (e: PointerEvent) => {
      if (!press || e.pointerId !== press.id) return;
      const { i, x, y, t } = press;
      press = null;
      const still = Math.hypot(e.clientX - x, e.clientY - y) <= CLICK_MOVE_PX;
      if (e.type === 'pointerup' && still && performance.now() - t < CLICK_MAX_MS) open(i);
    };

    arena.addEventListener('pointerdown', onDown);
    arena.addEventListener('pointerup', onUp);
    arena.addEventListener('pointercancel', onUp);

    /* ── Observers ──────────────────────────────────────── */
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) shown = -1;
        }
      },
      { threshold: 0 },
    );
    io.observe(section);

    const ro = new ResizeObserver(() => {
      layout();
      if (reduced) render(1);
    });
    ro.observe(arena);
    ro.observe(headerEl);

    layout();
    if (reduced) render(1);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      trigger?.kill(true);
      io.disconnect();
      ro.disconnect();
      arena.removeEventListener('pointerdown', onDown);
      arena.removeEventListener('pointerup', onUp);
      arena.removeEventListener('pointercancel', onUp);
      for (const c of cards) {
        c.el.removeAttribute('data-state');
        c.el.style.transform = '';
        c.el.style.opacity = '';
      }
      apiRef.current = null;
    };
    // refs are stable; options are read through optionsRef
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return apiRef;
}
