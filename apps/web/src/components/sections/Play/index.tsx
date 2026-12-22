import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { Section } from '@/components/layout/Section';
import { Card } from '@/components/ui/Card';
import { workHref } from '@/lib/routes';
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
import { PixelArt } from './PixelArt';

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
 * (see {@link CaseStudyLink}).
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
          <Card.Root
            key={project.slug}
            interactive
            data-particles-avoid
            data-particles-perch
            data-study-card
          >
            <Card.Badge className="mb-2 compact:mb-4">
              {project.state}
            </Card.Badge>
            <Card.Media data-study-media>
              <PixelArt scene={project.scene} />
            </Card.Media>
            <Card.Title data-particles-perch>{project.title}</Card.Title>
            <Card.Description>{project.summary}</Card.Description>
            <Card.Tags aria-label={`${project.title} technologies`}>
              {project.tags.map((tag) => (
                <Card.Tag key={tag}>{tag}</Card.Tag>
              ))}
            </Card.Tags>
            <Card.Open />
            <CaseStudyLink
              href={workHref(project.slug)}
              aria-label={`Open ${project.title}`}
              className="absolute inset-0 z-1 rounded-card"
            />
          </Card.Root>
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
