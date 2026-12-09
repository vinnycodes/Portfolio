/**
 * Plays a case study's {@link transitions | transition} open and closed,
 * and flies the card's image to its place in the case study meanwhile.
 * Loaded only when a visitor is about to open one (it brings in GSAP).
 *
 * @see components/case-study/CaseStudyProvider.tsx
 */

import { gsap } from 'gsap';

import type { CaseStudyTransition } from '@/types/content';

import { fade, transitions } from './transitions';
import type { Render } from './transitions';

/** Seconds for the whole way there and back (design: 1600 and 1300ms). */
const OPEN_SECONDS = 1.6;
const CLOSE_SECONDS = 1.3;
/** The design opens book notes faster than it turns pages. */
const EXPAND_SECONDS = 0.6;
/** Either way, under reduced motion. */
const FADE_SECONDS = 0.2;
/** Progress at which the text starts to rise. */
const TEXT_START = 0.6;

/**
 * The same ease the transitions use, over the same time, so the image moves
 * with the page. (The design holds it still for the first third, which
 * looks detached when the page itself doesn't move, as with `curtain`.)
 */
const flightEase = gsap.parseEase('power2.inOut');
const clamp = gsap.utils.clamp(0, 1);
const mix = gsap.utils.interpolate;

/** Inline styles a transition may set on the page or panel. */
const STYLES = [
  'backfaceVisibility',
  'boxShadow',
  'clipPath',
  'filter',
  'opacity',
  'position',
  'transform',
  'transformOrigin',
  'visibility',
  'zIndex',
] as const;

interface Options {
  page: HTMLElement;
  panel: HTMLElement;
  cover: HTMLElement;
  /** The card that was clicked; missing when opened by the Forward button. */
  card: HTMLElement | null;
  name: CaseStudyTransition;
  title: string;
}

export interface Transition {
  /**
   * Plays towards the case study, from wherever it is now.
   *
   * @returns Whether it got there (false if turned around or destroyed).
   */
  open(): Promise<boolean>;
  /** Plays back towards the page; resolves like {@link Transition.open}. */
  close(): Promise<boolean>;
  /** Stops and puts every element back as it was. */
  destroy(): void;
}

/** The framed image in the card, which flies to the case study, if any. */
function findMedia(card: HTMLElement | null) {
  return card?.querySelector<HTMLElement>('[data-study-media]') ?? null;
}

/** Copies an element; images reuse the file already on screen. */
function copyOf(element: HTMLElement) {
  const copy = element.cloneNode(true) as HTMLElement;
  const image = copy.querySelector('img');
  if (image) {
    image.src = element.querySelector('img')?.currentSrc ?? image.src;
    image.removeAttribute('srcset');
    image.removeAttribute('loading');
  }
  return copy;
}

interface Flyer {
  element: HTMLElement;
  /** The card's placeholder, fading to the case study's media on the way. */
  placeholder: HTMLElement | null;
  /** The card frame's own corners and padding, in px. */
  radius: number;
  padding: number;
}

/**
 * A box in the case study's frame, holding the card's picture. A card with
 * no picture yet flies its placeholder, which fades to the case study's.
 */
function createFlyer(media: HTMLElement, target: HTMLElement): Flyer {
  const element = document.createElement('div');
  element.className = `${target.className} pointer-events-none fixed z-130`;
  element.setAttribute('aria-hidden', 'true');
  // The target sizes itself by ratio; the flyer is sized every frame.
  element.style.aspectRatio = 'auto';

  const frame = getComputedStyle(media);
  const padding = parseFloat(frame.paddingTop) || 0;

  // Frames are see-through. Screenshots get a solid one in flight, or the
  // page and cover show through it. Scenes don't: theirs would be seen at
  // once, as a box over the card.
  if (!media.querySelector('svg')) {
    const { backgroundColor, backgroundImage } = getComputedStyle(target);
    const tint =
      backgroundImage === 'none'
        ? `linear-gradient(${backgroundColor} 0 0)`
        : backgroundImage;
    element.style.background = `${tint}, var(--color-canvas)`;
  }

  const copy = copyOf(media);
  let placeholder: HTMLElement | null = null;
  if (copy.querySelector('img, svg')) {
    element.append(...copy.childNodes);
  } else {
    element.append(...(target.cloneNode(true) as HTMLElement).childNodes);
    placeholder = copy;
    Object.assign(placeholder.style, {
      position: 'absolute',
      inset: '0',
      aspectRatio: 'auto',
      background: `linear-gradient(${frame.backgroundColor} 0 0), var(--color-canvas)`,
    });
    element.append(placeholder);
  }

  return {
    element,
    placeholder,
    radius: parseFloat(frame.borderTopLeftRadius) || 0,
    padding,
  };
}

/** Prepares a transition, drawn at its start; call `open()` to play it. */
export function createTransition({
  page,
  panel,
  cover,
  card,
  name,
  title,
}: Options): Transition {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const media = reduced ? null : findMedia(card);
  const target = reduced
    ? null
    : panel.querySelector<HTMLElement>('[data-study-target]');
  /** Where it opens from: the card's image, or the card itself. */
  const start = media ?? card;

  const state = { progress: 0 };
  let render: Render = () => {};
  let flyer: Flyer | null = null;
  const origin = { x: 0, y: 0 };
  let from = new DOMRect();
  let to = new DOMRect();
  let tween: gsap.core.Tween | null = null;
  /** The pieces are in place: after `setUp()`, until `clear()`. */
  let drawn = false;
  /** Reports the current play's outcome; called once. */
  let finish: ((arrived: boolean) => void) | null = null;

  /** Removes everything the transition drew. */
  function clear() {
    drawn = false;
    for (const element of [page, panel, cover]) {
      for (const style of STYLES) element.style[style] = '';
      element.style.backgroundColor = '';
    }
    cover.replaceChildren();
    flyer?.element.remove();
    flyer = null;
    if (target) target.style.opacity = '';
    if (media) media.style.visibility = '';
    panel.removeAttribute('data-animating');
    panel.style.removeProperty('--r');
  }

  /** Measures both ends and builds the pieces. Nothing may be moved yet. */
  function setUp() {
    drawn = true;
    // Without a card (Forward button, or it's gone) grow from the middle.
    from =
      start?.getBoundingClientRect() ??
      new DOMRect(innerWidth / 2, innerHeight / 2, 0, 0);
    if (target) to = target.getBoundingClientRect();
    // The page has no fill of its own; give it one so the case study
    // doesn't show through while both are on screen.
    page.style.backgroundColor = 'var(--color-canvas)';
    render = (reduced ? fade : transitions[name])({
      page,
      panel,
      cover,
      origin,
      from,
      title,
    });
    if (target && media) {
      flyer = createFlyer(media, target);
      document.body.append(flyer.element);
      media.style.visibility = 'hidden';
      target.style.opacity = '0';
    }
    if (!reduced) panel.setAttribute('data-animating', '');
  }

  /** Draws the current progress. */
  function draw() {
    const p = state.progress;
    const t = flightEase(p);
    const end = flyer ? to : from;
    const left = mix(from.left, end.left, t);
    const top = mix(from.top, end.top, t);
    const width = mix(from.width, end.width, t);
    const height = mix(from.height, end.height, t);
    origin.x = left + width / 2;
    origin.y = top + height / 2;

    render(p);
    panel.style.setProperty(
      '--r',
      `${clamp((p - TEXT_START) / (1 - TEXT_START))}`
    );
    if (!flyer) return;
    Object.assign(flyer.element.style, {
      left: `${left}px`,
      top: `${top}px`,
      width: `${width}px`,
      height: `${height}px`,
      borderRadius: `${mix(flyer.radius, 20, t)}px`,
      padding: `${mix(flyer.padding, 18, t)}px`,
    });
    if (flyer.placeholder) {
      flyer.placeholder.style.opacity = `${1 - clamp(t / 0.6)}`;
    }
  }

  function play(destination: 0 | 1, seconds: number) {
    tween?.kill();
    finish?.(false);
    return new Promise<boolean>((resolve) => {
      finish = resolve;
      tween = gsap.to(state, {
        progress: destination,
        // Turning around partway takes only as long as the way back.
        duration:
          (reduced ? FADE_SECONDS : seconds) *
          Math.abs(destination - state.progress),
        ease: 'none',
        onUpdate: draw,
        onComplete() {
          finish = null;
          tween = null;
          // Fully open, the case study is an ordinary layer again, so
          // resizing and scrolling need no help from here.
          clear();
          if (destination === 0) panel.style.visibility = 'hidden';
          resolve(true);
        },
      });
    });
  }

  setUp();
  draw();

  return {
    open() {
      // Reopened just as it finished closing, which hid it.
      if (!drawn && state.progress === 0) {
        panel.style.visibility = '';
        setUp();
        draw();
      }
      return play(1, name === 'expand' ? EXPAND_SECONDS : OPEN_SECONDS);
    },
    close() {
      // Cleared on arrival, and the visitor may have scrolled or resized.
      if (!tween && state.progress === 1) {
        setUp();
        draw();
      }
      return play(0, name === 'expand' ? EXPAND_SECONDS : CLOSE_SECONDS);
    },
    destroy() {
      tween?.kill();
      finish?.(false);
      clear();
    },
  };
}
