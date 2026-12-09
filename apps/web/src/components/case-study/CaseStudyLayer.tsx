'use client';

import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';

import { buttonClasses } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import type { CaseStudyTransition } from '@/types/content';

import styles from './CaseStudyProvider.module.scss';
import type { Transition } from './engine';

export type Engine = typeof import('./engine');

/** A case study the overlay can show. */
export interface CaseStudyEntry {
  href: string;
  title: string;
  transition: CaseStudyTransition;
  /** Close button's label. Defaults to "Close". */
  closeLabel?: string;
  /** Rendered on the server; only mounted while open. */
  content: ReactNode;
}

/** One open case study. */
export interface Layer {
  /** Its own every time it opens, so reopening starts afresh. */
  id: number;
  entry: CaseStudyEntry;
  /** Link that opened it, which gets focus back. */
  link: HTMLElement | null;
  engine: Engine;
  /** On its way out, until the closing animation ends. */
  closing: boolean;
}

/** What a panel opened over: the page, or the panel of the layer before. */
function elementBelow(panel: HTMLElement) {
  let element = panel.previousElementSibling;
  if (element?.hasAttribute('data-study-cover')) {
    element = element.previousElementSibling;
  }
  return element as HTMLElement | null;
}

/**
 * One case study on screen. Plays its transition when it appears and again
 * in reverse when `closing`; changing `closing` partway turns it around.
 * What it covers is inert, so Tab stays inside, and focus goes to its
 * close button and later back to the link.
 *
 * Render layers as siblings, straight after the page they cover.
 *
 * @param onClose - The visitor asked to close it.
 * @param onClosed - The closing animation has ended.
 */
export function CaseStudyLayer({
  layer: { id, entry, link, engine, closing },
  onClose,
  onClosed,
}: {
  layer: Layer;
  onClose: () => void;
  onClosed: (id: number) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const transition = useRef<Transition | null>(null);

  // Layout effects: the panel must be placed before it's first painted.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const cover = coverRef.current;
    const below = panel && elementBelow(panel);
    if (!panel || !cover || !below) return;

    below.inert = true;
    const card = link?.closest<HTMLElement>('[data-study-card]') ?? null;
    // Holds the card's hover effect, so the image flies back to where it left.
    card?.setAttribute('data-study-open', '');
    const current = engine.createTransition({
      page: below,
      panel,
      cover,
      card,
      name: entry.transition,
      title: entry.title,
    });
    transition.current = current;

    return () => {
      current.destroy();
      transition.current = null;
      // First, because nothing inside an inert element can take focus.
      below.inert = false;
      card?.removeAttribute('data-study-open');
      link?.focus({ preventScroll: true });
    };
  }, [engine, entry, link]);

  useLayoutEffect(() => {
    if (closing) {
      void transition.current?.close().then((arrived) => {
        if (arrived) onClosed(id);
      });
    } else {
      void transition.current?.open().then((arrived) => {
        if (arrived) closeRef.current?.focus({ preventScroll: true });
      });
    }
  }, [closing, engine, entry, id, link, onClosed]);

  return (
    <>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={entry.title}
        className={cn('fixed inset-0 z-90 bg-canvas', styles.panel)}
      >
        <div className="absolute inset-0 overflow-auto overscroll-contain">
          {entry.content}
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className={cn(
            buttonClasses('pill'),
            'absolute top-4.5 right-5.5 z-3 bg-canvas',
            styles.close
          )}
        >
          {entry.closeLabel ?? 'Close'}
        </button>
      </div>
      <div
        ref={coverRef}
        data-study-cover
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-110 overflow-hidden"
      />
    </>
  );
}
