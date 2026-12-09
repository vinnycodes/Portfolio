import type { Metadata } from 'next';

import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { Play } from '@/components/sections/Play';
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
      <Play
        copy={content.play}
        sideProjects={content.sideProjects}
        featuredSideProject={content.featuredSideProject}
        inspiration={content.inspiration}
        reading={content.reading}
      />
      <About
        copy={content.about}
        profile={content.profile}
        experience={content.experience}
        awards={content.awards}
      />
    </>
  );
}
