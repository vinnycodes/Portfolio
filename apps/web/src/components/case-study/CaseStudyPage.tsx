import Link from 'next/link';

import { buttonClasses } from '@/components/ui/Button';
import type { CaseStudyContent } from '@/data/case-studies';
import { cn } from '@/lib/cn';
import { HOME_HREF } from '@/lib/routes';

import { CaseStudy } from './CaseStudy';

/**
 * A case study on its own page: a shared link, a refresh, or a card
 * clicked without JavaScript. Looks like the overlay, with a link home
 * where its Close button is.
 *
 * @param back - Where that link goes. Defaults to the portfolio.
 * @see {@link CaseStudyProvider} for the overlay.
 */
export function CaseStudyPage({
  study,
  back = { href: HOME_HREF, label: 'Back to portfolio' },
}: {
  study: CaseStudyContent;
  back?: { href: string; label: string };
}) {
  return (
    <main className="min-h-svh">
      <Link
        href={back.href}
        className={cn(
          buttonClasses('pill'),
          'fixed top-4.5 right-5.5 z-3 bg-canvas opacity-100'
        )}
      >
        {back.label}
      </Link>
      <CaseStudy study={study} as="h1" />
    </main>
  );
}
