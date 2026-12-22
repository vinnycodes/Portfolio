import { About } from '@/components/sections/About';
import { Concept } from '@/components/sections/Concept';
import { Culture } from '@/components/sections/Culture';
import { Hero } from '@/components/sections/Hero';
import { Role } from '@/components/sections/Role';
import { Why } from '@/components/sections/Why';
import { Work } from '@/components/sections/Work';
import { getPortfolioContent } from '@/data/portfolio';
import { getRecentVisitors } from '@/data/visitors';

/**
 * The FlightStory page: hero, why FlightStory, work with Meltwater's
 * highlights, the role line by line, culture questions, the StevensNotes
 * concept with side projects, then the story. Title and description are
 * the site's own (app/layout.tsx).
 */
export default async function HomeRoute() {
  const [content, visitors] = await Promise.all([
    getPortfolioContent(),
    getRecentVisitors(),
  ]);
  const { flightStory } = content;

  return (
    <>
      <Hero profile={content.profile} site={content.site} visitors={visitors} />
      <Why content={flightStory.why} />
      <Work
        copy={content.work}
        projects={content.projects}
        highlights={flightStory.highlights}
      />
      <Role content={flightStory.role} />
      <Culture content={flightStory.culture} />
      <Concept
        content={flightStory.concept}
        sideProjects={content.sideProjects}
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
