/**
 * Marks `<html data-reveal-ready>` before first paint when motion is
 * allowed, so reveal targets start hidden instead of flashing visible and
 * then jumping. Without the flag (reduced motion, no JavaScript) all text
 * simply shows. Must stay dependency-free: it runs before React.
 */
export const revealInitScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-reveal-ready','')}catch(e){}`;

/**
 * Plays an element's reveal again from the start.
 *
 * @param root - A revealed `Reveal` (components/ui/Reveal).
 */
export function replayReveal(root: HTMLElement) {
  if (!root.hasAttribute('data-revealed')) return;
  const targets = root.querySelectorAll<HTMLElement>(
    '[data-reveal-word], [data-reveal-block]'
  );
  // Jump back to the hidden state; with transitions on, it would animate
  // there, and be turned around before it had visibly moved.
  for (const target of targets) target.style.transition = 'none';
  root.removeAttribute('data-revealed');
  // Reading layout makes the browser apply that before what follows.
  void root.offsetHeight;
  for (const target of targets) target.style.transition = '';
  root.setAttribute('data-revealed', '');
}
