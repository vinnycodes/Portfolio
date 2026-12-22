'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import styles from './About.module.scss';

/**
 * The experience list's scrolling box (design: .xs). Its foot fades while
 * there's more below, and the fade goes once it's scrolled to the end, so
 * the last role isn't left faded.
 */
export function Scroller({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(true);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const check = () =>
      setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 2);
    check();
    el.addEventListener('scroll', check, { passive: true });
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', check);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={box}
      tabIndex={0}
      role="region"
      aria-label={label}
      data-more={more || undefined}
      className={styles.scroller}
    >
      {children}
    </div>
  );
}
