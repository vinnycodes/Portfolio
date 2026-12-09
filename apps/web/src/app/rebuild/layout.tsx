import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { InlineScript } from '@/components/ui/InlineScript';
import { getPortfolioContent } from '@/data/portfolio';
import { revealInitScript } from '@/lib/reveal';
import { themeInitScript } from '@/lib/theme';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    noimageindex: true,
  },
};

export default async function RebuildLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const content = await getPortfolioContent();

  return (
    <div className="min-h-svh">
      {/* Runs before the header paints so the saved theme never flashes
          and reveal targets start hidden instead of jumping. */}
      <InlineScript html={themeInitScript + revealInitScript} />
      <Header site={content.site} />
      <main>{children}</main>
      <Footer site={content.site} faq={content.faq} />
    </div>
  );
}
