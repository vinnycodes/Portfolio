import type { Metadata } from 'next';

import { Hero } from '@/components/sections/Hero';
import { getPortfolioContent } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Rebuild · Vinny Nyamu',
  description: 'An unlisted preview of the portfolio v3 rebuild.',
};

export default async function RebuildRoute() {
  const content = await getPortfolioContent();

  return <Hero profile={content.profile} site={content.site} />;
}
