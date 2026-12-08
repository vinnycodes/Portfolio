'use client';

import { useEffect, useRef, useState } from 'react';

import styles from './Hero.module.scss';
import { startParticles } from './particles';

/**
 * Decorative aura beside the hero text. Without JavaScript (or canvas) it
 * is a breathing conic glow; once particles start, the glow hides and the
 * element only anchors the particle orb.
 */
export function Aura() {
  const ref = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const stop = startParticles(ref.current);
    setParticles(Boolean(stop));
    return stop;
  }, []);

  return (
    <div
      ref={ref}
      className={styles.aura}
      data-particles={particles || undefined}
      aria-hidden="true"
    />
  );
}
