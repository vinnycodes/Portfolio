import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Cursor } from '@/components/ui/Cursor';
import { InlineScript } from '@/components/ui/InlineScript';
import { revealInitScript } from '@/lib/reveal';
import { shortcutsInitScript } from '@/lib/shortcuts';
import { themeInitScript } from '@/lib/theme';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    noimageindex: true,
  },
};

/**
 * Shared by the portfolio page and the standalone case-study pages.
 * The header and footer belong to the portfolio page: see (site)/layout.tsx.
 */
export default function RebuildLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      {/* Runs before the page paints so the saved theme never flashes
          and reveal targets start hidden instead of jumping. */}
      <InlineScript
        html={themeInitScript + revealInitScript + shortcutsInitScript}
      />
      {children}
      <Cursor />
    </>
  );
}
