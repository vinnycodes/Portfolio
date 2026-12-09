/**
 * Coloured particles for {@link ThemeToggle} (design: the `#thm` script).
 * While the toggle is hovered or focused, dots drizzle down the top 150px
 * of the viewport. A click bursts them for 40 frames, then they reset to
 * drizzling: outward from the button when switching to dark (as the dark
 * page grows out of it), inward when switching to light (as it shrinks
 * back in).
 *
 * It draws on one fixed, full-viewport canvas appended to `<body>`, so the
 * header's backdrop filter can't clip it. The canvas fades with CSS
 * (`.drizzle`, `[data-on]` and `[data-burst]` in ThemeToggle.module.scss);
 * the frame loop stops once it has faded out.
 *
 * Drizzling and bursting are tracked apart: a burst always shows at full
 * opacity, even when the drizzle is off (a tap, or a second click after
 * the canvas faded), and when it ends the canvas only fades out if the
 * drizzle wasn't asked for.
 *
 * @see components/ui/ThemeToggle/index.tsx
 * @see components/ui/ThemeToggle/ThemeToggle.module.scss
 */

import { readTheme } from '@/lib/theme';

/** Brand accents: violet, pink, amber, cyan. */
const COLORS = ['124 92 255', '255 95 162', '255 179 71', '61 224 255'];
/** Drizzle band height in px; dots fade out as they fall through it. */
const BAND = 150;
/** Frames a click burst lasts. */
const BURST_FRAMES = 40;
/** Canvas fade-out (500ms in the SCSS) plus a little slack. */
const FADE_MS = 550;
/** Final frames of an implosion, over which the dots fade into the button. */
const IMPLODE_FADE_FRAMES = 10;

/**
 * Which way a burst goes: `out` throws the dots from the button, `in`
 * gathers them into it.
 */
export type BurstDirection = 'out' | 'in';

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  /** Sway phase, so the dots don't sway in step. */
  phase: number;
}

export interface Drizzle {
  /** Fades the canvas in and drizzles until {@link Drizzle.stop}. */
  start(): void;
  /** Fades the drizzle out; a running burst still finishes first. */
  stop(): void;
  /**
   * Throws every dot out from (x, y), in viewport px, or (`in`) starts
   * them spread around it and pulls them into it.
   */
  burst(x: number, y: number, direction?: BurstDirection): void;
  /** Removes the canvas and listeners. */
  destroy(): void;
}

/**
 * Builds the canvas and its dots.
 *
 * @param className - Class for the canvas (fixed position and fade).
 */
export function createDrizzle(className: string): Drizzle {
  const canvas = document.createElement('canvas');
  canvas.className = className;
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;
  // Cap the pixel ratio: tiny dots don't need full retina resolution.
  const ratio = Math.min(devicePixelRatio || 1, 1.5);
  let width = 0;
  let height = 0;
  /** Whether the frame loop is scheduled. */
  let running = false;
  /** Whether the drizzle is wanted (toggle hovered or focused). */
  let drizzling = false;
  /** Burst frames left; 0 means no burst. */
  let burstLeft = 0;
  let burstDirection: BurstDirection = 'out';
  let haltTimer: ReturnType<typeof setTimeout> | undefined;

  function resize() {
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  function makeDot(): Dot {
    return {
      x: Math.random() * width,
      y: Math.random() * BAND,
      vx: (Math.random() - 0.5) * 0.2,
      vy: 0.12 + Math.random() * 0.4,
      size: 0.8 + Math.random() * 1.8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
    };
  }

  // Fewer dots on narrow screens (design: under 820px).
  let dots = Array.from({ length: width < 820 ? 90 : 200 }, makeDot);

  /** Starts the frame loop if it isn't running; cancels a pending halt. */
  function run() {
    clearTimeout(haltTimer);
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  /** Stops the loop once the canvas has faded, unless it's needed again. */
  function haltAfterFade() {
    clearTimeout(haltTimer);
    haltTimer = setTimeout(() => {
      if (!drizzling && !burstLeft) running = false;
    }, FADE_MS);
  }

  function endBurst() {
    dots = dots.map(makeDot);
    delete canvas.dataset.burst;
    if (!drizzling) haltAfterFade();
  }

  function frame(time: number) {
    if (!running) return;
    requestAnimationFrame(frame);
    ctx.clearRect(0, 0, width, height);
    // Additive blending makes the dots glow on the dark theme.
    ctx.globalCompositeOperation =
      readTheme() === 'dark' ? 'lighter' : 'source-over';

    for (const dot of dots) {
      if (burstLeft > 0) {
        dot.x += dot.vx;
        dot.y += dot.vy;
      } else {
        dot.x += dot.vx + Math.sin(time / 900 + dot.phase) * 0.15;
        dot.y += dot.vy;
        // Fell out of the band: respawn just above it.
        if (dot.y > BAND) Object.assign(dot, makeDot(), { y: -4 });
      }
      // Outward dots fade as they spread; inward ones stay bright until
      // the last few frames, then fade into the button.
      const alpha =
        burstLeft === 0
          ? Math.max(0, 1 - dot.y / BAND)
          : burstDirection === 'out'
            ? burstLeft / BURST_FRAMES
            : Math.min(1, burstLeft / IMPLODE_FADE_FRAMES);
      ctx.globalAlpha = alpha * 0.95;
      ctx.fillStyle = `rgb(${dot.color})`;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
      ctx.fill();
    }

    if (burstLeft > 0 && --burstLeft === 0) endBurst();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  return {
    start() {
      drizzling = true;
      canvas.dataset.on = '';
      run();
    },
    stop() {
      drizzling = false;
      delete canvas.dataset.on;
      if (!burstLeft) haltAfterFade();
    },
    burst(x, y, direction = 'out') {
      burstLeft = BURST_FRAMES;
      burstDirection = direction;
      // Shown at once, skipping the fade-in: the burst is over in ~670ms.
      canvas.dataset.burst = '';
      for (const dot of dots) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 9;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        if (direction === 'out') {
          Object.assign(dot, { x, y, vx, vy });
        } else {
          // The outward burst run backwards: start where that burst would
          // end and fly in, so every dot reaches (x, y) on the last frame.
          Object.assign(dot, {
            x: x + vx * BURST_FRAMES,
            y: y + vy * BURST_FRAMES,
            vx: -vx,
            vy: -vy,
          });
        }
      }
      run();
    },
    destroy() {
      running = false;
      clearTimeout(haltTimer);
      removeEventListener('resize', resize);
      canvas.remove();
    },
  };
}
