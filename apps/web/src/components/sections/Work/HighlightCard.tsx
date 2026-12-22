import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { Card } from '@/components/ui/Card';
import { workHref } from '@/lib/routes';
import type { HighlightContent } from '@/types/content';

import { HighlightArt } from './HighlightArt';

/**
 * One piece of a larger job (design: #work .cg .sp): its scene, title,
 * summary and tags. The whole card opens the highlight's case study.
 */
export function HighlightCard({ highlight }: { highlight: HighlightContent }) {
  return (
    <Card.Root
      interactive
      data-particles-avoid
      data-study-card
      className="pb-15.5"
    >
      <Card.Media data-study-media>
        <HighlightArt scene={highlight.scene} />
      </Card.Media>
      <Card.Title>{highlight.title}</Card.Title>
      <Card.Description>{highlight.summary}</Card.Description>
      <Card.Tags aria-label={`${highlight.title} topics`}>
        {highlight.tags.map((tag) => (
          <Card.Tag key={tag}>{tag}</Card.Tag>
        ))}
      </Card.Tags>
      <Card.Open />
      <CaseStudyLink
        href={workHref(highlight.slug)}
        aria-label={`Open ${highlight.title}`}
        className="absolute inset-0 z-1 rounded-card"
      />
    </Card.Root>
  );
}
