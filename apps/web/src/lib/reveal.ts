/**
 * Marks `<html data-reveal-ready>` before first paint when motion is
 * allowed, so reveal targets start hidden instead of flashing visible and
 * then jumping. Without the flag (reduced motion, no JavaScript) all text
 * simply shows. Must stay dependency-free: it runs before React.
 */
export const revealInitScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-reveal-ready','')}catch(e){}`;
