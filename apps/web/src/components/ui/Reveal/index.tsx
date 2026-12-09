'use client';

import { type ComponentProps, useEffect, useRef } from 'react';

type Element = 'div' | 'section' | 'ul';

type RevealProps = Omit<ComponentProps<'div'>, 'ref'> & {
  as?: Element;
  /** `load` plays on mount; `view` when 20% is on screen (once). */
  trigger?: 'load' | 'view';
};

/**
 * Resolves once web fonts are ready and the next frame has started, so
 * words don't swap font (and shift) mid-rise.
 */
function whenSettled() {
  return document.fonts.ready.then(
    () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  );
}

/**
 * Plays the reveals inside it: `RevealText` words rise from their masks,
 * and elements marked `data-reveal-block="n"` fade up after n steps
 * (design: #faq .si / .rv). The motion itself is CSS transitions in
 * styles/_reveal.scss; this only decides when to start. Does nothing under
 * reduced motion or before the init script has marked the page.
 *
 * @param trigger - `load` plays immediately; `view` (default) on scroll.
 * @see components/ui/RevealText — the word-by-word text it plays
 * @see styles/_reveal.scss — the transitions and the no-JS fallback
 * @see lib/reveal.ts — the init script that sets `data-reveal-ready`
 */
export function Reveal({
  as = 'div',
  trigger = 'view',
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // One ref type for every allowed element; they share the props used here.
  const Tag = as as 'div';

  useEffect(() => {
    const root = ref.current;
    const html = document.documentElement;
    if (!root || !html.hasAttribute('data-reveal-ready')) return;
    // JavaScript is running: turn off the CSS fallback (styles/_reveal.scss).
    html.setAttribute('data-reveal-live', '');

    /**
     * Set by the cleanup below when the component unmounts or the effect
     * re-runs (React Strict Mode runs effects twice in development). `play`
     * may still be waiting in `whenSettled()` then; the flag stops it from
     * touching an element that's gone.
     */
    let cancelled = false;

    /**
     * Starts the reveal:
     * 1. Copies each block's `data-reveal-block` step into its `--reveal-i`
     *    (CSS turns steps into a transition delay).
     * 2. Waits for fonts and the next frame, so the hidden starting state
     *    is painted first; otherwise the browser skips to the end with no
     *    transition, and words could swap font mid-rise.
     * 3. Sets `data-revealed` on the root. The CSS in styles/_reveal.scss
     *    moves every word and block to its resting state, each after its
     *    own delay.
     */
    const play = async () => {
      root
        .querySelectorAll<HTMLElement>('[data-reveal-block]')
        .forEach((block) =>
          block.style.setProperty(
            '--reveal-i',
            block.dataset.revealBlock ?? '0'
          )
        );
      await whenSettled();
      if (!cancelled) root.setAttribute('data-revealed', '');
    };

    if (trigger === 'load') {
      // `void`: deliberately not awaited (an effect can't be async).
      void play();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void play();
      },
      { threshold: 0.2 }
    );
    observer.observe(root);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [trigger]);

  return <Tag ref={ref} {...props} />;
}
