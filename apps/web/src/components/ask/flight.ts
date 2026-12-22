/**
 * The chat button's flight into the FAQ and back (design: #askg). A
 * gradient "blob" stands in for the button: it flies over and grows to
 * cover the FAQ (the part on screen), then wipes away to reveal it.
 *
 * @see components/ask/AskChat.tsx for what starts it.
 */

import { replayReveal } from '@/lib/reveal';

/** Milliseconds, from the design. */
const FLY_IN = 820;
const FLY_OUT = 800;
const HOLD = 200;
const WIPE = 900;

interface Pieces {
  blob: HTMLElement;
  button: HTMLElement;
  faq: HTMLElement;
  /** The flight is over. Not called if it was stopped. */
  onEnd: () => void;
}

/** Stops a flight where it is; another can carry on from there. */
type Stop = () => void;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Cubic in-out. */
function ease(t: number) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

function place(blob: HTMLElement, { left, top, width, height }: Box) {
  Object.assign(blob.style, {
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
  });
}

/**
 * The part of the FAQ on screen. A long conversation makes the FAQ many
 * screens tall, and the blob only needs to cover what's being looked at.
 * While the FAQ is still below the screen, it's at most a screen tall.
 */
function onScreen(faq: HTMLElement): Box {
  const { left, top, width, height, bottom } = faq.getBoundingClientRect();
  const from = Math.max(top, 0);
  const to = Math.min(bottom, innerHeight);
  return to > from
    ? { left, width, top: from, height: to - from }
    : { left, width, top, height: Math.min(height, innerHeight) };
}

/** Where the blob starts: wherever it already is, or `otherwise`. */
function takeOff(blob: HTMLElement, otherwise: () => Box): Box {
  const from = blob.hidden ? otherwise() : blob.getBoundingClientRect();
  blob.hidden = false;
  blob.style.transition = 'none';
  blob.style.clipPath = 'inset(0)';
  place(blob, from);
  return from;
}

/**
 * Moves the blob to `target`, then keeps it there. The target is measured
 * every frame, because the page may be scrolling under it.
 */
function fly(
  blob: HTMLElement,
  from: Box,
  target: () => Box,
  duration: number,
  onArrive: () => void
): Stop {
  const start = performance.now();
  let arrived = false;
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const to = target();
    const mix = (key: keyof Box) => from[key] + (to[key] - from[key]) * ease(t);
    place(blob, {
      left: mix('left'),
      top: mix('top'),
      width: mix('width'),
      height: mix('height'),
    });
    frame = requestAnimationFrame(step);
    if (t === 1 && !arrived) {
      arrived = true;
      onArrive();
    }
  });
  return () => cancelAnimationFrame(frame);
}

/** Button to FAQ. */
export function flyToFaq({ blob, button, faq, onEnd }: Pieces): Stop {
  const from = takeOff(blob, () => button.getBoundingClientRect());
  let timer: ReturnType<typeof setTimeout>;
  // Faded rather than hidden, so a field in it keeps focus.
  faq.style.opacity = '0';

  const stopFlying = fly(
    blob,
    from,
    () => onScreen(faq),
    FLY_IN,
    () => {
      faq.style.opacity = '';
      replayReveal(faq);
      timer = setTimeout(() => {
        blob.style.transition = `clip-path ${WIPE}ms var(--ease-expansion)`;
        blob.style.clipPath = 'inset(0 0 100%)';
        timer = setTimeout(() => {
          stopFlying();
          blob.hidden = true;
          onEnd();
        }, WIPE);
      }, HOLD);
    }
  );

  return () => {
    stopFlying();
    clearTimeout(timer);
    faq.style.opacity = '';
  };
}

/**
 * FAQ to button. The FAQ has just scrolled out of view by now, so the blob
 * rises from under the screen. (The design starts with the FAQ still in
 * view and wipes color back over it, covering what's being read.)
 */
export function flyToButton({ blob, button, faq, onEnd }: Pieces): Stop {
  const from = takeOff(blob, () => {
    const { left, width } = faq.getBoundingClientRect();
    return { left, width, top: innerHeight, height: 120 };
  });
  const stopFlying = fly(
    blob,
    from,
    () => button.getBoundingClientRect(),
    FLY_OUT,
    () => {
      stopFlying();
      blob.hidden = true;
      onEnd();
    }
  );
  return stopFlying;
}
