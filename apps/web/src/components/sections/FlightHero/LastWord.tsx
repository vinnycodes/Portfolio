'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

import type { ParticleWordEvent } from '../Hero/particles';
import styles from './FlightHero.module.scss';

/**
 * The headline's last word (design: #w3), which cycles through `words` on
 * click or Enter, and by itself every few seconds near the top of the
 * page. Its particles move into the next word first, then the word fades
 * across. The first renders on the server; changes are announced.
 */
export function LastWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const changedAt = useRef(0);

  const next = useCallback(() => {
    const el = ref.current;
    if (!el || performance.now() - changedAt.current < 800) return;
    changedAt.current = performance.now();
    const to = (index + 1) % words.length;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const event: ParticleWordEvent = new CustomEvent('particles:word', {
      detail: words[to],
      bubbles: true,
    });
    el.dispatchEvent(event);
    if (still) return setIndex(to);
    setFading(true);
    setTimeout(() => {
      setIndex(to);
      setFading(false);
    }, 700);
  }, [index, words]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      const slow = ref.current?.closest('[data-slow]');
      if (document.hidden || slow || scrollY > innerHeight * 0.5) return;
      if (performance.now() - changedAt.current < 6000) return;
      next();
    }, 6500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <i
      ref={ref}
      data-atom
      role="button"
      tabIndex={0}
      aria-live="polite"
      title="Click to change"
      className={cn(styles.atom, styles.word, fading && 'opacity-0!')}
      onClick={next}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        next();
      }}
    >
      {words[index]}
    </i>
  );
}
