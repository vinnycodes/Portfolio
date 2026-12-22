'use client';

import { type MouseEvent, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

import styles from './Culture.module.scss';

/** Rings of the tear, from the click outward; the last reaches past the edge. */
const RINGS = [0, 38, 95];
/** Shards per ring. */
const SPOKES = 11;

type Point = [number, number];

/** A jagged ring of points around the click, `r` pixels out. */
function ring(x: number, y: number, r: number, k: number, exact: boolean) {
  return Array.from({ length: SPOKES }, (_, i): Point => {
    const turn = (i + (k % 2) * 0.5 + (Math.random() - 0.5) * 0.55) / SPOKES;
    const angle = turn * Math.PI * 2;
    const q = exact ? r : r * (0.78 + Math.random() * 0.44);
    return [x + Math.cos(angle) * q, y + Math.sin(angle) * q];
  });
}

/**
 * Breaks the sheet into shards around (x, y) that fly back and fall away.
 * Resolves when the last shard is gone.
 */
function tear(sheet: HTMLElement, x: number, y: number, w: number, h: number) {
  const far = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 30;
  const rings = [...RINGS, far * 1.25].map((r, k) => ring(x, y, r, k, k === 3));
  const done: Promise<unknown>[] = [];

  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < SPOKES; i++) {
      const n = (i + 1) % SPOKES;
      const poly: Point[] = k
        ? [rings[k]![i]!, rings[k]![n]!, rings[k + 1]![n]!, rings[k + 1]![i]!]
        : [[x, y], rings[1]![i]!, rings[1]![n]!];
      const cx = poly.reduce((t, p) => t + p[0], 0) / poly.length;
      const cy = poly.reduce((t, p) => t + p[1], 0) / poly.length;
      const d = Math.hypot(cx - x, cy - y);
      const [ux, uy] = [(cx - x) / (d || 1), (cy - y) / (d || 1)];

      const shard = sheet.cloneNode(true) as HTMLElement;
      const path = poly.map(
        ([px, py]) => `${px.toFixed(1)}px ${py.toFixed(1)}px`
      );
      shard.style.clipPath = `polygon(${path.join()})`;
      shard.style.transformOrigin = `${cx}px ${cy}px`;
      shard.style.transition = 'none';
      sheet.after(shard);

      const spin = `${Math.random() - 0.5},${Math.random() - 0.5},.4`;
      const fall = `translate3d(${-ux * 20}px,${60 + Math.random() * 50}px,-900px)`;
      done.push(
        shard.animate(
          [
            { transform: 'none', opacity: 1 },
            {
              transform: `translate3d(${ux * 14}px,${uy * 14}px,-90px) rotate3d(${uy},${-ux},0,38deg)`,
              opacity: 1,
              offset: 0.3,
            },
            {
              transform: `${fall} rotate3d(${spin},${120 + Math.random() * 120}deg)`,
              opacity: 0,
            },
          ],
          {
            duration: 850,
            delay: Math.min(260, d * 0.9),
            easing: 'cubic-bezier(.4,0,.7,1)',
            fill: 'both',
          }
        ).finished
      );
    }
  }
  // Hidden, not removed: React still owns the sheet until the wall unmounts.
  sheet.style.visibility = 'hidden';
  return Promise.allSettled(done);
}

interface PaperWallProps {
  /** The wall's paper color, e.g. `bg-[#438f7a]`. */
  className?: string;
}

/**
 * A sheet of paper over an answer (design: .wall button). It dents where
 * the pointer presses and tears open on click, then is gone for good.
 * With reduced motion it simply disappears.
 */
export function PaperWall({ className }: PaperWallProps) {
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
  const [gone, setGone] = useState(false);
  const torn = useRef(false);

  /** Puts the dent under the pointer, or the middle without one. */
  const aim = (event?: MouseEvent) => {
    const el = button.current!;
    const box = el.getBoundingClientRect();
    const x = event?.clientX ? event.clientX - box.left : box.width / 2;
    const y = event?.clientX ? event.clientY - box.top : box.height / 2;
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
    return [x, y, box.width, box.height] as const;
  };

  const open = (event: MouseEvent) => {
    if (torn.current) return;
    torn.current = true;
    const [x, y, w, h] = aim(event);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !sheet.current?.animate) return setGone(true);
    void tear(sheet.current, x, y, w, h).then(() => setGone(true));
  };

  if (gone) return null;
  return (
    <button
      ref={button}
      type="button"
      aria-label="Push through to the answer"
      className={cn(styles.button, pressed && styles.pressed)}
      onPointerMove={aim}
      onPointerDown={(event) => {
        aim(event);
        setPressed(true);
      }}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onClick={open}
    >
      <span ref={sheet} className={cn(styles.sheet, className)} aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <b
            key={i}
            className="block text-[4.375rem]/[0.84] font-extrabold tracking-[-0.03em]"
          >
            PUSH
          </b>
        ))}
      </span>
    </button>
  );
}
