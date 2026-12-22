import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { Card } from '@/components/ui/Card';
import { workHref } from '@/lib/routes';
import type { SideProjectContent } from '@/types/content';

import { PixelArt } from './PixelArt';

/**
 * A side project's card (design: .sp): state, pixel-art scene, title,
 * summary and tags. The whole card opens its case study.
 *
 * @see {@link CaseStudyLink}
 */
export function SideProjectCard({ project }: { project: SideProjectContent }) {
  return (
    <Card.Root
      interactive
      data-particles-avoid
      data-particles-perch
      data-study-card
    >
      <Card.Badge className="mb-2 compact:mb-4">{project.state}</Card.Badge>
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
  );
}
