'use client';

import { type ReactNode, useEffect, useRef } from 'react';

import { startParticles } from '../Hero/particles';
import styles from './FlightHero.module.scss';

/**
 * The hero's stage. Starts the particle field in words mode on the
 * headline (the design's atoms), and hands the eased pointer position
 * (--px, --py, -0.5 to 0.5) and the scroll offset (--sc) to the cards as
 * custom properties, so each drifts at its own depth. Nothing moves under
 * reduced motion.
 *
 * @see {@link startParticles}
 */
export function Stage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    const title = el?.querySelector('h1');
    if (!el || !title || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const stopParticles = startParticles(title, { words: true, aside: true });

    let px = 0;
    let py = 0;
    let cx = 0;
    let cy = 0;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      px = event.clientX / innerWidth - 0.5;
      py = event.clientY / innerHeight - 0.5;
    };
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (scrollY > innerHeight) return;
      cx += (px - cx) * 0.06;
      cy += (py - cy) * 0.06;
      el.style.setProperty('--px', cx.toFixed(3));
      el.style.setProperty('--py', cy.toFixed(3));
      el.style.setProperty('--sc', String(scrollY));
    };
    addEventListener('pointermove', onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', onMove);
      stopParticles?.();
    };
  }, []);

  return (
    <div ref={stage} className={styles.stage}>
      {children}
    </div>
  );
}
