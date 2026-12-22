import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { Play } from '@/components/sections/Play';
import { Work } from '@/components/sections/Work';
import { getPortfolioContent } from '@/data/portfolio';
import { getRecentVisitors } from '@/data/visitors';

/** The portfolio: hero, work, play and about. Title and description are the site's own (app/layout.tsx). */
export default async function HomeRoute() {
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
        notes={content.notes}
        collections={content.collections}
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
