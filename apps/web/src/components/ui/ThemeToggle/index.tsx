'use client';

import type { MouseEvent } from 'react';

import { Button } from '@/components/ui/Button';
import { MoonIcon, SunIcon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { applyTheme, readTheme } from '@/lib/theme';

import styles from './ThemeToggle.module.scss';

/**
 * Light/dark switch. The new theme grows from the button as a circle
 * (View Transitions); it switches instantly when that is unsupported or
 * motion is reduced.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) return applyTheme(next);

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    );

    document
      .startViewTransition(() => applyTheme(next))
      .ready.then(() =>
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0 at ${x}px ${y}px)`,
              `circle(${r}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 750,
            easing: 'cubic-bezier(.5, 0, .2, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      )
      // A newer toggle skipped this transition; the theme is already applied.
      .catch(() => {});
  }

  return (
    <Button
      variant="outline"
      className={className}
      aria-label="Toggle light and dark mode"
      onClick={toggle}
    >
      <SunIcon size={18} className={cn(styles.icon, styles.sun)} />
      <MoonIcon size={18} className={cn(styles.icon, styles.moon)} />
    </Button>
  );
}
