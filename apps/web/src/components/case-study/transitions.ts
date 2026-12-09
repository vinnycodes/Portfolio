/**
 * The page transitions a card can use to open its case study (design: the
 * TXS table). Each one sets up its pieces, then draws any point in time:
 * 0 is the portfolio page, 1 is the case study. Because a frame depends
 * only on that number, closing is the same animation run backwards, and
 * an open one can turn around halfway.
 *
 * @see components/case-study/engine.ts for what drives them.
 */

import { gsap } from 'gsap';

import type { CaseStudyTransition } from '@/types/content';

/** The pieces a transition moves. */
export interface Stage {
  /** What it opens over: the portfolio page, or another case study. */
  page: HTMLElement;
  /** The case study, filling the viewport above the page. */
  panel: HTMLElement;
  /** Empty layer above both, for panels that cover the screen. */
  cover: HTMLElement;
  /** Center of the flying image, in viewport px; updated every frame. */
  origin: { x: number; y: number };
  /** Where it opens from: the card or its image, in viewport px. */
  from: DOMRect;
  title: string;
}

/** Draws the transition at `progress` (0 = page, 1 = case study). */
export type Render = (progress: number) => void;

const ease = gsap.parseEase('power2.inOut');
const clamp = gsap.utils.clamp(0, 1);

function show(panel: HTMLElement, visible: boolean) {
  panel.style.visibility = visible ? 'visible' : 'hidden';
}

/** Shows the panel for any progress past the very start. */
function showOnceStarted(panel: HTMLElement, progress: number) {
  show(panel, progress > 0.001);
}

/** Makes the page pivot on the middle of what's on screen, not its own. */
function pivotPageOnView(page: HTMLElement) {
  page.style.transformOrigin = `50% ${scrollY + innerHeight / 2}px`;
}

/**
 * Splits a cover transition in two: covering the page (first half), then
 * uncovering the case study, which swaps in at the midpoint.
 *
 * @param draw - Draws the cover `q` (0–1) of the way through its half.
 */
function coverThenReveal(
  panel: HTMLElement,
  draw: (q: number, covering: boolean) => void
): Render {
  return (p) => {
    const covering = p < 0.5;
    draw(covering ? p * 2 : p * 2 - 1, covering);
    show(panel, !covering);
  };
}

/** Adds gradient strips that fill the cover, in columns or rows. */
function addStrips(cover: HTMLElement, count: number, axis: 'x' | 'y') {
  // Slightly oversized so no hairline shows between strips.
  const size = `${100 / count + 0.3}%`;
  return Array.from({ length: count }, (_, i) => {
    const strip = document.createElement('div');
    strip.className =
      'absolute bg-[linear-gradient(135deg,var(--color-violet),var(--color-pink)_70%,var(--color-amber))]';
    const start = `${(i * 100) / count}%`;
    Object.assign(
      strip.style,
      axis === 'x'
        ? { left: start, width: size, top: '0', height: '100%' }
        : { top: start, height: size, left: '0', width: '100%' }
    );
    cover.append(strip);
    return strip;
  });
}

/** Progress of strip `i` when each starts `gap` after the one before. */
function staggered(q: number, i: number, count: number, gap: number) {
  return ease(clamp((q - i * gap) / (1 - gap * (count - 1))));
}

export const transitions: Record<
  CaseStudyTransition,
  (stage: Stage) => Render
> = {
  /** The card itself grows to fill the screen (design: #cb). */
  expand({ panel, cover, from }) {
    // The case study is the page's color, so it needs an edge to be seen.
    // Drawn separately, since clipping the panel would clip its border.
    const edge = document.createElement('div');
    edge.className = 'absolute border border-border';
    cover.append(edge);
    return (p) => {
      const remaining = 1 - ease(p);
      const inset = [
        from.top,
        innerWidth - from.right,
        innerHeight - from.bottom,
        from.left,
      ]
        .map((side) => `${side * remaining}px`)
        .join(' ');
      const radius = `${18 * remaining}px`;
      panel.style.clipPath = `inset(${inset} round ${radius})`;
      edge.style.inset = inset;
      edge.style.borderRadius = radius;
      showOnceStarted(panel, p);
    };
  },

  /** A gradient panel rises over the page, then lifts off. */
  curtain({ panel, cover }) {
    const [strip] = addStrips(cover, 1, 'y');
    return coverThenReveal(panel, (q, covering) => {
      const y = covering ? 1 - ease(q) : -ease(q);
      strip.style.transform = `translateY(${y * 100}%)`;
    });
  },

  /** The same panel, crossing from left to right. */
  wipe({ panel, cover }) {
    const [strip] = addStrips(cover, 1, 'y');
    return coverThenReveal(panel, (q, covering) => {
      const x = covering ? ease(q) - 1 : ease(q);
      strip.style.transform = `translateX(${x * 100}%)`;
    });
  },

  /** Six columns grow from the bottom one by one, then shrink to the top. */
  columns({ panel, cover }) {
    const strips = addStrips(cover, 6, 'x');
    return coverThenReveal(panel, (q, covering) => {
      strips.forEach((strip, i) => {
        const t = staggered(q, i, strips.length, 0.07);
        strip.style.transformOrigin = covering ? '50% 100%' : '50% 0%';
        strip.style.transform = `scaleY(${covering ? t : 1 - t})`;
      });
    });
  },

  /** Seven rows slide in from alternating sides and out the other. */
  slices({ panel, cover }) {
    const strips = addStrips(cover, 7, 'y');
    return coverThenReveal(panel, (q, covering) => {
      strips.forEach((strip, i) => {
        const side = i % 2 ? 1 : -1;
        const t = staggered(q, i, strips.length, 0.06);
        const x = covering ? side * (1 - t) : -side * t;
        strip.style.transform = `translateX(${x * 100}%)`;
      });
    });
  },

  /** The title types itself across a grid of cells, then erases. */
  typewriter({ panel, cover, title }) {
    const columns = innerWidth < 700 ? 5 : 9;
    const size = innerWidth / columns;
    const count = columns * Math.ceil(innerHeight / size);
    const phrase = `${title.toUpperCase()} `;
    const cells = Array.from({ length: count }, (_, i) => {
      const cell = document.createElement('div');
      cell.className =
        'absolute grid place-items-center bg-text font-mono text-[clamp(1.375rem,5vw,4rem)] leading-none font-medium text-canvas opacity-0';
      Object.assign(cell.style, {
        left: `${(i % columns) * size}px`,
        top: `${Math.floor(i / columns) * size}px`,
        width: `${size + 1}px`,
        height: `${size + 1}px`,
      });
      cell.textContent = phrase.charAt(i % phrase.length);
      cover.append(cell);
      return cell;
    });
    return coverThenReveal(panel, (q, covering) => {
      const typed = q * (count + 6);
      cells.forEach((cell, i) => {
        cell.style.opacity = i < typed === covering ? '1' : '0';
      });
    });
  },

  /** The case study opens as a circle from the card's image. */
  circle({ panel, origin }) {
    return (p) => {
      const radius = ease(clamp(p / 0.8)) * Math.hypot(innerWidth, innerHeight);
      panel.style.clipPath = `circle(${radius}px at ${origin.x}px ${origin.y}px)`;
      show(panel, radius > 0.5);
    };
  },

  /** The page sinks back and dims while the case study slides up over it. */
  stack({ page, panel }) {
    pivotPageOnView(page);
    return (p) => {
      const q = ease(p);
      panel.style.transform = `translateY(${(1 - q) * 100}%)`;
      panel.style.boxShadow = `0 -30px 80px rgb(0 0 0 / ${0.35 * (1 - q)})`;
      page.style.transform = `scale(${1 - 0.1 * q})`;
      page.style.filter = `brightness(${1 - 0.45 * q})`;
      showOnceStarted(panel, p);
    };
  },

  /** The case study slides in from the right, nudging the page left. */
  'slide-over'({ page, panel }) {
    return (p) => {
      const q = ease(p);
      panel.style.transform = `translateX(${(1 - q) * 100}%)`;
      panel.style.boxShadow = `-30px 0 80px rgb(0 0 0 / ${0.35 * (1 - q)})`;
      page.style.transform = `translateX(${-q * 22}%)`;
      page.style.filter = `brightness(${1 - 0.4 * q})`;
      showOnceStarted(panel, p);
    };
  },

  /** Page and case study are two faces of a turning cube. */
  cube({ page, panel }) {
    pivotPageOnView(page);
    page.style.backfaceVisibility = panel.style.backfaceVisibility = 'hidden';
    return (p) => {
      const q = ease(p);
      const depth = innerWidth / 2;
      const face = (degrees: number) =>
        `perspective(2600px) translateZ(${-depth}px) rotateY(${degrees}deg) translateZ(${depth}px)`;
      page.style.transform = face(-90 * q);
      panel.style.transform = face(90 * (1 - q));
      page.style.filter = `brightness(${1 - 0.6 * q})`;
      panel.style.filter = `brightness(${0.4 + 0.6 * q})`;
      showOnceStarted(panel, p);
    };
  },

  /** The page swings away to the left as the case study swings in. */
  carousel({ page, panel }) {
    pivotPageOnView(page);
    return (p) => {
      const q = ease(p);
      page.style.transform = `perspective(2000px) translateX(${-q * 70}%) rotateY(${q * 38}deg) scale(${1 - 0.28 * q})`;
      page.style.opacity = `${1 - 0.7 * q}`;
      panel.style.transform = `perspective(2000px) translateX(${(1 - q) * 70}%) rotateY(${-(1 - q) * 38}deg) scale(${0.72 + 0.28 * q})`;
      panel.style.opacity = `${0.3 + 0.7 * q}`;
      showOnceStarted(panel, p);
    };
  },

  /** The page turns like a book page, uncovering the case study. */
  peel({ page, panel, cover }) {
    const shade = document.createElement('div');
    shade.className =
      'absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/55%),transparent_60%)]';
    cover.append(shade);
    // The page goes on top, with its shadow between it and the case study
    // (the design casts it over the page too, which darkens it at once).
    page.style.position = 'relative';
    page.style.zIndex = '95';
    cover.style.zIndex = '92';
    page.style.transformOrigin = `0 ${scrollY + innerHeight / 2}px`;
    page.style.backfaceVisibility = 'hidden';
    return (p) => {
      const q = ease(p);
      page.style.transform = `perspective(2400px) rotateY(${-q * 105}deg)`;
      page.style.filter = `brightness(${1 - 0.25 * q})`;
      panel.style.transform = `scale(${0.95 + 0.05 * q})`;
      shade.style.opacity = `${1 - q}`;
      showOnceStarted(panel, p);
    };
  },
};

/** Plain fade, used instead of any of the above under reduced motion. */
export function fade({ panel }: Stage): Render {
  return (p) => {
    panel.style.opacity = `${p}`;
    showOnceStarted(panel, p);
  };
}
