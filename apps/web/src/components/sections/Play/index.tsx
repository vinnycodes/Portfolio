import { Section } from '@/components/layout/Section';
import { Card } from '@/components/ui/Card';
import type {
  FeaturedSideProjectContent,
  InspirationGroup,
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
  featuredSideProject: FeaturedSideProjectContent;
  inspiration: readonly InspirationGroup[];
  reading: readonly ReadingItem[];
}

/**
 * Side projects and influences (design: #play): project cards with
 * pixel-art scenes, the "How this site is built" card, then link lists
 * and current reads. Cards open nothing until card expansion (Phase 4).
 */
export function Play({
  copy,
  sideProjects,
  featuredSideProject,
  inspiration,
  reading,
}: PlayProps) {
  return (
    <Section.Root
      id="play"
      aria-labelledby="play-title"
      className="border-t border-border py-(--section-space)"
    >
      <Section.Title id="play-title" className="mb-9" data-particles-perch>
        {copy.title}
      </Section.Title>
      {copy.intro ? (
        <p className="prtfo-description -mt-3 mb-8 max-w-[56ch]">
          {copy.intro}
        </p>
      ) : null}
      <div className="mb-20 grid grid-cols-2 gap-3.5 max-layout:grid-cols-1">
        {sideProjects.map((project) => (
          <Card.Root key={project.slug} interactive data-particles-perch>
            <Card.Badge className="mb-2 compact:mb-4">
              {project.state}
            </Card.Badge>
            <Card.Media>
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
          </Card.Root>
        ))}
        <FeaturedSideProject content={featuredSideProject} />
      </div>
      <Lists inspiration={inspiration} reading={reading} />
    </Section.Root>
  );
}
