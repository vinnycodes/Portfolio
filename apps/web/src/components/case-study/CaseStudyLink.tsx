'use client';

import Link from 'next/link';
import { createContext, use } from 'react';
import type { ComponentProps, MouseEvent } from 'react';

/** How links reach the overlay; null where there isn't one. */
export interface CaseStudyActions {
  /** Opens the case study at `href` over the page. */
  open(href: string, link: HTMLElement): void;
  /** Loads the animation code ahead of a likely click. */
  preload(): void;
}

/** Provided by components/case-study/CaseStudyProvider.tsx. */
export const CaseStudyContext = createContext<CaseStudyActions | null>(null);

/**
 * Link to a case study. A plain click opens it over the page with the
 * card's transition; anything else (a new tab, no JavaScript, a page
 * without the overlay) goes to its own page.
 *
 * Wrap the card in `data-study-card`, and mark its image with
 * `data-study-media` to fly it into the case study.
 */
export function CaseStudyLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const actions = use(CaseStudyContext);

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!actions) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    actions.open(href, event.currentTarget);
  }

  return (
    <Link
      href={href}
      prefetch={false}
      data-study-href={href}
      onClick={onClick}
      onPointerEnter={actions?.preload}
      onFocus={actions?.preload}
      {...props}
    />
  );
}
