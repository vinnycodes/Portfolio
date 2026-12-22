import { Section } from '@/components/layout/Section';
import type {
  FeaturedSideProjectContent,
  InspirationGroup,
  NoteItem,
  PortfolioContent,
  ReadingItem,
  SectionCopy,
  SideProjectContent,
} from '@/types/content';

import { FeaturedSideProject } from './FeaturedSideProject';
import { Lists } from './Lists';
import { SideProjectCard } from './SideProjectCard';

interface PlayProps {
  copy: SectionCopy;
  sideProjects: readonly SideProjectContent[];
  /** Hidden when the Play slice picks none. */
  featuredSideProject?: FeaturedSideProjectContent;
  inspiration: readonly InspirationGroup[];
  notes: readonly NoteItem[];
  reading: readonly ReadingItem[];
  collections: PortfolioContent['collections'];
}

/**
 * Side projects and influences (design: #play): project cards with
 * pixel-art scenes, the "How this site is built" card, then the Current
 * inspiration, notes and reads cards. Project cards and the reads card open a case study
 * (see {@link SideProjectCard}).
 */
export function Play({
  copy,
  sideProjects,
  featuredSideProject,
  inspiration,
  notes,
  reading,
  collections,
}: PlayProps) {
  return (
    <Section.Root id="play" aria-labelledby="play-title">
      <Section.Title id="play-title" className="mb-11" data-particles-perch>
        {copy.title}
      </Section.Title>
      {copy.intro ? (
        <p className="prtfo-description -mt-3 mb-8 max-w-[56ch]">
          {copy.intro}
        </p>
      ) : null}
      <div className="mb-20 grid grid-cols-2 gap-3.5 max-layout:grid-cols-1">
        {sideProjects.map((project) => (
          <SideProjectCard key={project.slug} project={project} />
        ))}
        {featuredSideProject ? (
          <FeaturedSideProject content={featuredSideProject} />
        ) : null}
      </div>
      <Lists
        inspiration={inspiration}
        notes={notes}
        reading={reading}
        collections={collections}
      />
    </Section.Root>
  );
}
