'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/cn';

import styles from './Cursor.module.scss';

/** Emoji shown while pointing inside a section, by its id (from the design). */
const EMOJI: Record<string, string> = {
  work: '🧑🏿‍💻',
  play: '🎮',
  about: '☕',
  contact: '👋🏽',
};
const SECTIONS = Object.keys(EMOJI)
  .map((id) => `#${id}`)
  .join(',');

/**
 * Custom mouse cursor (design: .dot, .ring): a dot that follows the mouse
 * and becomes an emoji in each section, and a ring that trails behind and
 * grows over links and buttons.
 *
 * Only for a mouse with motion allowed. The system cursor is hidden by
 * `data-cursor` on `<html>` (styles/global.scss), set on the first mouse
 * move, so a visitor is never left with no cursor at all.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const wanted = matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    if (!dot || !ring || !wanted.matches) return;

    const html = document.documentElement;
    const mouse = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    function move(element: HTMLElement, { x, y }: typeof mouse) {
      element.style.transform = `translate(${x}px, ${y}px)`;
    }

    /** Eases the ring toward the mouse, and stops once it's there. */
    function follow(now: number) {
      // 18% of the way per 60th of a second, at any refresh rate.
      const step = 1 - 0.82 ** (Math.min(now - last, 50) / 16.67);
      last = now;
      trail.x += (mouse.x - trail.x) * step;
      trail.y += (mouse.y - trail.y) * step;
      move(ring!, trail);
      const left = Math.hypot(mouse.x - trail.x, mouse.y - trail.y);
      frame = left > 0.1 ? requestAnimationFrame(follow) : 0;
    }

    function pointAt(target: Element | null) {
      const id = target?.closest(SECTIONS)?.id;
      const emoji = id ? EMOJI[id] : '';
      if (dot!.textContent !== emoji) dot!.textContent = emoji;
      dot!.toggleAttribute('data-emoji', Boolean(emoji));
      ring!.toggleAttribute('data-link', Boolean(target?.closest('a, button')));
    }

    function hide() {
      html.removeAttribute('data-cursor');
    }

    function onMove(event: PointerEvent) {
      const target = event.target instanceof Element ? event.target : null;
      // Popovers draw above everything, this included.
      if (event.pointerType !== 'mouse' || target?.closest('[popover]')) {
        hide();
        return;
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!html.hasAttribute('data-cursor')) {
        Object.assign(trail, mouse);
        html.setAttribute('data-cursor', '');
      }
      move(dot!, mouse);
      pointAt(target);
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(follow);
      }
    }

    /** The page moves under a still mouse. */
    function onScroll() {
      if (!html.hasAttribute('data-cursor')) return;
      pointAt(document.elementFromPoint(mouse.x, mouse.y));
    }

    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    html.addEventListener('pointerleave', hide);
    return () => {
      removeEventListener('pointermove', onMove);
      removeEventListener('scroll', onScroll);
      html.removeEventListener('pointerleave', hide);
      cancelAnimationFrame(frame);
      hide();
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={cn(
          styles.cursor,
          styles.dot,
          'text-[1.625rem] leading-none'
        )}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={cn(styles.cursor, styles.ring)}
      />
    </>
  );
}
