'use client';

import { useEffect, useRef } from 'react';
import type { FocusEvent, MouseEvent, PointerEvent } from 'react';

import { Button } from '@/components/ui/Button';
import { MoonIcon, SunIcon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { applyTheme, readTheme } from '@/lib/theme';

import { createDrizzle } from './drizzle';
import type { Drizzle } from './drizzle';
import styles from './ThemeToggle.module.scss';

/** True when the visitor asked the OS for less motion. */
function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Light/dark switch, animated with View Transitions:
 * - light → dark: the dark page grows out of the button as a circle.
 * - dark → light: the dark page shrinks back into the button, uncovering
 *   the light one (`data-theme-transition="contract"` puts the old page on
 *   top; see styles/global.scss).
 *
 * It switches instantly when View Transitions are unsupported or motion is
 * reduced.
 * Hovering it with a mouse, or focusing it from the keyboard, drizzles
 * coloured dots along the top of the page. A click bursts them out of the
 * button going to dark, and pulls them into it going to light. Both are
 * skipped when motion is reduced.
 *
 * @see {@link createDrizzle} for the particles.
 * @see lib/theme.ts for how the theme is stored and restored.
 */
export function ThemeToggle({ className }: { className?: string }) {
  /** Created on first use, so visitors who never hover pay nothing. */
  const drizzle = useRef<Drizzle | null>(null);

  useEffect(() => () => drizzle.current?.destroy(), []);

  /** The particle canvas, or null when motion is reduced. */
  function particles() {
    if (prefersReducedMotion()) return null;
    return (drizzle.current ??= createDrizzle(styles.drizzle));
  }

  // Mouse only: a tap fires pointerenter but never a matching leave, which
  // would leave the drizzle running on touch screens.
  function onPointerEnter(event: PointerEvent) {
    if (event.pointerType === 'mouse') particles()?.start();
  }

  // Keyboard focus only, for the same reason (a tap focuses the button).
  function onFocus(event: FocusEvent<HTMLButtonElement>) {
    if (event.currentTarget.matches(':focus-visible')) particles()?.start();
  }

  function stop() {
    drizzle.current?.stop();
  }

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || prefersReducedMotion()) {
      return applyTheme(next);
    }

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // Radius that reaches the farthest corner from the button.
    const r = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    );
    const grow = next === 'dark';
    const root = document.documentElement;

    // The dots follow the circle: out with the growing dark page, in with
    // the shrinking one.
    particles()?.burst(x, y, grow ? 'out' : 'in');

    if (!grow) root.dataset.themeTransition = 'contract';
    let clip: Animation | undefined;
    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready
      .then(() => {
        const circles = [
          `circle(0 at ${x}px ${y}px)`,
          `circle(${r}px at ${x}px ${y}px)`,
        ];
        clip = root.animate(
          { clipPath: grow ? circles : circles.reverse() },
          {
            duration: 750,
            // The mirrored curve, so the shrink is the grow played
            // backwards.
            easing: grow
              ? 'cubic-bezier(.5, 0, .2, 1)'
              : 'cubic-bezier(.8, 0, .5, 1)',
            pseudoElement: grow
              ? '::view-transition-new(root)'
              : '::view-transition-old(root)',
            // Hold the final circle until the transition tears down.
            // Without it the shrunk dark snapshot snaps back to full size
            // for a frame: the flash at the end of dark → light.
            fill: 'forwards',
          }
        );
      })
      // A newer toggle skipped this transition; the theme is already applied.
      .catch(() => {});
    transition.finished.finally(() => {
      delete root.dataset.themeTransition;
      // A held (fill: forwards) animation outlives its pseudo-element;
      // drop it so every toggle doesn't leave one behind.
      clip?.cancel();
    });
  }

  return (
    <Button
      variant="outline"
      className={className}
      aria-label="Toggle light and dark mode"
      onClick={toggle}
      onPointerEnter={onPointerEnter}
      onPointerLeave={stop}
      onFocus={onFocus}
      onBlur={stop}
    >
      <SunIcon size={18} className={cn(styles.icon, styles.sun)} />
      <MoonIcon size={18} className={cn(styles.icon, styles.moon)} />
    </Button>
  );
}
