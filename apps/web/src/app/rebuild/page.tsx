import type { Metadata } from 'next';

import { Hero } from '@/components/sections/Hero';
import { Work } from '@/components/sections/Work';
import { getPortfolioContent } from '@/data/portfolio';
import { getRecentVisitors } from '@/data/visitors';

export const metadata: Metadata = {
  title: 'Rebuild · Vinny Nyamu',
  description: 'An unlisted preview of the portfolio v3 rebuild.',
};

export default async function RebuildRoute() {
  const [content, visitors] = await Promise.all([
    getPortfolioContent(),
    getRecentVisitors(),
  ]);

  return (
    <>
      <Hero profile={content.profile} site={content.site} visitors={visitors} />
      <Work copy={content.work} projects={content.projects} />
    </>
  );
}
