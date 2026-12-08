import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { getPortfolioContent } from '@/data/portfolio';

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
    <div className="rebuild-layout">
      <Header site={content.site} />
      <main>{children}</main>
      <Footer site={content.site} />
    </div>
  );
}
