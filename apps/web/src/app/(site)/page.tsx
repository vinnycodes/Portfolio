import { About } from '@/components/sections/About';
import { Brief } from '@/components/sections/Brief';
import { Concept } from '@/components/sections/Concept';
import { Culture } from '@/components/sections/Culture';
import { FlightHero } from '@/components/sections/FlightHero';
import { Role } from '@/components/sections/Role';
import { Why } from '@/components/sections/Why';
import { Work } from '@/components/sections/Work';
import { getPortfolioContent } from '@/data/portfolio';

/**
 * The FlightStory page: hero, why FlightStory, the Monday brief, work with Meltwater's
 * highlights, the role line by line, culture questions, the StevensNotes
 * concept with side projects, then the story. Title and description are
 * the site's own (app/layout.tsx).
 */
export default async function HomeRoute() {
  const content = await getPortfolioContent();
  const { flightStory } = content;

  return (
    <>
      <FlightHero
        hero={flightStory.hero}
        profile={content.profile}
        site={content.site}
      />
      <Why content={flightStory.why} />
      <Brief content={flightStory.brief} />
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
