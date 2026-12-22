import type { Metadata } from 'next';
import Link from 'next/link';

import { StevensNotesPage } from '@/components/sections/Brief/StevensNotesPage';
import { buttonClasses } from '@/components/ui/Button';
import { getPortfolioContent } from '@/data/portfolio';
import { STEVENS_NOTES_CARD } from '@/lib/og';
import { cn } from '@/lib/cn';

const DESCRIPTION =
  'Hundreds of conversations, one question: ask anything and get an answer from The Diary Of A CEO, with the episode and minute behind each line. A concept I built for the Monday brief.';

export const metadata: Metadata = {
  title: 'StevensNotes',
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'Vinny Builds',
    url: '/stevensnotes',
    title: 'StevensNotes, a concept by Vinny',
    description: DESCRIPTION,
    images: [STEVENS_NOTES_CARD],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StevensNotes, a concept by Vinny',
    description: DESCRIPTION,
    images: [STEVENS_NOTES_CARD],
  },
};

/**
 * StevensNotes at its own address: a shared link, a refresh, or the Ship
 * step's expand button without JavaScript. Looks like the overlay, with a
 * link back to the brief where its Close button is.
 */
export default async function StevensNotesRoute() {
  const { flightStory } = await getPortfolioContent();
  return (
    <main>
      <Link
        href="/#brief"
        className={cn(
          buttonClasses('pill'),
          'fixed top-4.5 right-5.5 z-3 bg-canvas opacity-100'
        )}
      >
        Back to the brief
      </Link>
      <StevensNotesPage footnote={flightStory.brief.footnote} as="h1" />
    </main>
  );
}
