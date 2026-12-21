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

import { CaseStudyLayer } from './CaseStudyLayer';
import type { CaseStudyEntry, Layer } from './CaseStudyLayer';
import { CaseStudyContext } from './CaseStudyLink';

/** Loads the animation code. The browser keeps it after the first time. */
function loadEngine() {
  return import('./engine');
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
 * Opens case studies over the page (design: #cx, #cb). They stack, so a
 * book's notes can open over the reading list. The address bar is the
 * source of truth: opening adds a history entry, and Close, Escape and
 * Back all go back one, which plays the top transition in reverse.
 * Pressing Back or Forward mid-way turns the animation around.
 *
 * @param floating - Fixed-position extras. They're kept out of the page,
 *   which transitions move: a transform would carry fixed elements along.
 * @see {@link CaseStudyLink} for the links that open it.
 * @see {@link CaseStudyLayer} for each one on screen.
 */
export function CaseStudyProvider({
  entries,
  floating,
  children,
}: {
  entries: readonly CaseStudyEntry[];
  floating?: ReactNode;
  children: ReactNode;
}) {
  /** Open case studies, bottom to top. */
  const [layers, setLayers] = useState<readonly Layer[]>([]);
  /**
   * The same list, without waiting for React to render it. Back, Forward
   * and the end of an animation can land within one frame, and each must
   * see what the last one did.
   */
  const latest = useRef<readonly Layer[]>([]);
  const update = useCallback((next: readonly Layer[]) => {
    latest.current = next;
    setLayers(next);
  }, []);
  const nextId = useRef(0);
  /** Going back already; a second Escape must not go back twice. */
  const leaving = useRef(false);

  /** Adds the case study at the current address on top. */
  const show = useCallback(
    async (entry: CaseStudyEntry, link: HTMLElement | null) => {
      let engine;
      try {
        engine = await loadEngine();
      } catch {
        // Couldn't load the animation: go to the page itself.
        location.assign(entry.href);
        return;
      }
      // Back may have been pressed while loading.
      if (location.pathname !== entry.href) return;
      update([
        ...latest.current.filter((layer) => layer.entry.href !== entry.href),
        { id: nextId.current++, entry, link, engine, closing: false },
      ]);
    },
    [update]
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
    if (leaving.current || !layers.length || layers.at(-1)?.closing) return;
    leaving.current = true;
    history.back();
  }, [layers]);

  const onClosed = useCallback(
    (id: number) => {
      // Not if Forward has reopened it since.
      update(
        latest.current.filter((layer) => layer.id !== id || !layer.closing)
      );
    },
    [update]
  );

  const actions = useMemo(
    () => ({
      open,
      preload() {
        // A failure here is retried, and handled, on click.
        loadEngine().catch(() => {});
      },
    }),
    [open]
  );

  // Back and Forward: keep what's open up to the current address.
  useEffect(() => {
    function onPopState() {
      leaving.current = false;
      const path = location.pathname;
      const entry = entries.find(({ href }) => href === path);
      const index = latest.current.findIndex(
        (layer) => layer.entry.href === path
      );
      if (entry && index < 0) {
        const link = [
          ...document.querySelectorAll<HTMLElement>(
            `[data-study-href="${path}"]`
          ),
        ].at(-1);
        void show(entry, link ?? null);
        return;
      }
      update(
        latest.current.map((layer, i) => ({ ...layer, closing: i > index }))
      );
    }
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, [entries, show, update]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') requestClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [requestClose]);

  const isOpen = layers.length > 0;
  useLayoutEffect(() => (isOpen ? lockScroll() : undefined), [isOpen]);

  const title = layers.findLast((layer) => !layer.closing)?.entry.title;
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = `${title} · Vinny Builds`; // as in app/layout.tsx
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <CaseStudyContext value={actions}>
      <div>{children}</div>
      {layers.map((layer) => (
        <CaseStudyLayer
          key={layer.id}
          layer={layer}
          onClose={requestClose}
          onClosed={onClosed}
        />
      ))}
      {/* Last, so it doesn't come between a layer and what it covers. */}
      <div inert={isOpen}>{floating}</div>
    </CaseStudyContext>
  );
}
