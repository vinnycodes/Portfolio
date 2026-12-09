'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';

import { buttonClasses } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import type { CaseStudyTransition } from '@/types/content';

import { CaseStudyContext } from './CaseStudyLink';
import styles from './CaseStudyProvider.module.scss';
import type { Transition } from './engine';

type Engine = typeof import('./engine');

/** A case study the overlay can show. */
export interface CaseStudyEntry {
  href: string;
  title: string;
  transition: CaseStudyTransition;
  /** Rendered on the server; only mounted while open. */
  content: ReactNode;
}

interface Active {
  entry: CaseStudyEntry;
  /** Link that opened it, which gets focus back. */
  link: HTMLElement | null;
}

/** Stops the page scrolling, without it shifting as the scrollbar goes. */
function lockScroll() {
  const { style, clientWidth } = document.documentElement;
  const scrollbar = innerWidth - clientWidth;
  style.overflow = 'hidden';
  if (scrollbar) style.paddingRight = `${scrollbar}px`;
  return () => {
    style.overflow = '';
    style.paddingRight = '';
  };
}

/**
 * Opens case studies over the page (design: #cx). The address bar is the
 * source of truth: opening adds a history entry, and Close, Escape and
 * Back all go back one, which plays the transition in reverse. Pressing
 * Back or Forward mid-way turns the animation around.
 *
 * While open, the page behind is inert (so Tab stays in the case study)
 * and doesn't scroll; closing returns focus to the link.
 *
 * @see {@link CaseStudyLink} for the links that open it.
 * @see components/case-study/engine.ts for the animation.
 */
export function CaseStudyProvider({
  entries,
  children,
}: {
  entries: readonly CaseStudyEntry[];
  children: ReactNode;
}) {
  const [active, setActive] = useState<Active | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const engine = useRef<Engine | null>(null);
  const transition = useRef<Transition | null>(null);
  /** Going back already; a second Escape must not go back twice. */
  const leaving = useRef(false);

  const load = useCallback(async () => {
    engine.current ??= await import('./engine');
  }, []);

  /** Plays the transition open, then moves focus into the case study. */
  const playOpen = useCallback(async () => {
    const arrived = await transition.current?.open();
    if (arrived) closeRef.current?.focus({ preventScroll: true });
  }, []);

  /** Shows the case study at the current address, or none. */
  const show = useCallback(
    async (entry: CaseStudyEntry, link: HTMLElement | null) => {
      try {
        await load();
      } catch {
        // Couldn't load the animation: go to the page itself.
        location.assign(entry.href);
        return;
      }
      // Back may have been pressed while loading.
      if (location.pathname !== entry.href) return;
      leaving.current = false;
      setActive({ entry, link });
    },
    [load]
  );

  const open = useCallback(
    (href: string, link: HTMLElement) => {
      const entry = entries.find((item) => item.href === href);
      if (!entry) return location.assign(href);
      // Next.js supports this: the address changes, the page stays.
      history.pushState(null, '', href);
      void show(entry, link);
    },
    [entries, show]
  );

  const requestClose = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    history.back();
  }, []);

  const actions = useMemo(
    () => ({
      open,
      preload() {
        // A failure here is retried, and handled, on click.
        load().catch(() => {});
      },
    }),
    [open, load]
  );

  // Back and Forward.
  useEffect(() => {
    async function onPopState() {
      const entry = entries.find(({ href }) => href === location.pathname);
      if (entry && entry.href === active?.entry.href) {
        leaving.current = false;
        void playOpen();
      } else if (entry) {
        const link = document.querySelector<HTMLElement>(
          `[data-study-href="${entry.href}"]`
        );
        void show(entry, link);
      } else if (active) {
        leaving.current = true;
        const closed = await transition.current?.close();
        if (closed !== false) setActive(null);
      }
    }
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, [active, entries, show, playOpen]);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') requestClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [active, requestClose]);

  // Layout effect: the panel must be placed before it's first painted.
  useLayoutEffect(() => {
    const page = pageRef.current;
    const panel = panelRef.current;
    const cover = coverRef.current;
    if (!active || !engine.current || !page || !panel || !cover) return;

    const { entry, link } = active;
    const pageTitle = document.title;
    document.title = `${entry.title} · Vinny Nyamu`;
    page.inert = true;
    const unlockScroll = lockScroll();
    const current = engine.current.createTransition({
      page,
      panel,
      cover,
      card: link?.closest<HTMLElement>('[data-study-card]') ?? null,
      name: entry.transition,
      title: entry.title,
    });
    transition.current = current;
    void playOpen();

    return () => {
      current.destroy();
      transition.current = null;
      leaving.current = false;
      unlockScroll();
      page.inert = false;
      document.title = pageTitle;
      link?.focus({ preventScroll: true });
    };
  }, [active, playOpen]);

  return (
    <CaseStudyContext value={actions}>
      <div ref={pageRef}>{children}</div>
      {active ? (
        <>
          <div
            key={active.entry.href}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={active.entry.title}
            className={cn('fixed inset-0 z-90 bg-canvas', styles.panel)}
          >
            <div className="absolute inset-0 overflow-auto overscroll-contain">
              {active.entry.content}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={requestClose}
              className={cn(
                buttonClasses('pill'),
                'absolute top-4.5 right-5.5 z-3 bg-canvas',
                styles.close
              )}
            >
              Close
            </button>
          </div>
          <div
            ref={coverRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-110 overflow-hidden"
          />
        </>
      ) : null}
    </CaseStudyContext>
  );
}
