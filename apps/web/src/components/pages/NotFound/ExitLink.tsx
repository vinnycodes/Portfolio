'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';

/** How long the 404 page's exit plays (NotFound.module.scss, roll-away). */
const EXIT_MS = 1000;

/**
 * A link that lets the 404 page leave before it goes. Marks the page
 * `data-leaving`, which plays the exit, then navigates. Opening in a new
 * tab and reduced motion go straight there. Next loads the next page in
 * full when leaving its 404; the browser keeps this one on screen until
 * that page paints, and the homepage plays its own entrance.
 */
export function ExitLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey) return;
        if (event.shiftKey || event.altKey) return;
        const page = event.currentTarget.closest('main');
        if (!page || matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return;
        }
        event.preventDefault();
        if (page.hasAttribute('data-leaving')) return;
        page.setAttribute('data-leaving', '');
        setTimeout(() => router.push(href), EXIT_MS);
      }}
    />
  );
}
