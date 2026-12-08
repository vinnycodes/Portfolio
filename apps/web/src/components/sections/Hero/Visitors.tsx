'use client';

import { useId, useSyncExternalStore } from 'react';

import { cn } from '@/lib/cn';
import type { Visitor } from '@/types/content';

import styles from './Hero.module.scss';

// The viewer's clock when the page loaded; null during server rendering so
// hydration matches, then the widget appears with times relative to it.
const loadedAt = Date.now();
const noSubscribe = () => () => {};

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function ago(iso: string, now: number) {
  const minutes = Math.round((Date.parse(iso) - now) / 60_000);
  if (minutes > -2) return 'now';
  if (minutes > -60) return relative.format(minutes, 'minute');
  return relative.format(Math.round(minutes / 60), 'hour');
}

/**
 * People who viewed the site in the last 24 hours, including the current
 * viewer: a live dot and count, with a tooltip listing each location on
 * hover or focus. Hidden until mounted (times are relative to the viewer's
 * clock), as it will be while the live service loads.
 */
export function Visitors({ visitors }: { visitors: readonly Visitor[] }) {
  const now = useSyncExternalStore(
    noSubscribe,
    () => loadedAt,
    () => null
  );
  const tipId = useId();

  if (now === null || visitors.length === 0) return null;

  return (
    <span className={styles.visitors} tabIndex={0} aria-describedby={tipId}>
      <i className={styles.pulse} aria-hidden="true" />
      <span>
        <b className="font-semibold">{visitors.length}</b> here today
      </span>
      <span
        id={tipId}
        role="tooltip"
        className={cn('text-sm leading-[1.7]', styles.tip)}
      >
        {visitors.map((visitor) => (
          <span
            key={visitor.id}
            className="flex justify-between gap-3.5 whitespace-nowrap"
          >
            <span className="inline-flex items-center">
              <span
                className="mr-2 inline-grid size-5.5 flex-none place-items-center rounded-full bg-violet text-white"
                aria-hidden="true"
              >
                {visitor.location.charAt(0)}
              </span>
              {visitor.isCurrent ? 'You · ' : ''}
              {visitor.location}
              <span className="ml-1.5 rounded-full border border-border px-2 py-px text-xs opacity-90">
                {visitor.countryCode}
              </span>
            </span>
            <small className="text-text-muted">
              {ago(visitor.lastSeen, now)}
            </small>
          </span>
        ))}
      </span>
    </span>
  );
}
