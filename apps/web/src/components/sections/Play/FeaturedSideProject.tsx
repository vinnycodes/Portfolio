'use client';

import { useState } from 'react';

import { Card } from '@/components/ui/Card';
import { TagButton } from '@/components/ui/Tag';
import type { FeaturedSideProjectContent } from '@/types/content';

import { PixelArt } from './PixelArt';

/**
 * Wide featured side-project card (design: .sp.wide, #arch). Built from the
 * same Card parts as the other side projects; it is separate only because
 * its tags are buttons with state. Picking one presses it and shows its
 * note in place of the prompt.
 */
export function FeaturedSideProject({
  content,
}: {
  content: FeaturedSideProjectContent;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const note = picked === null ? content.prompt : content.notes[picked].note;

  return (
    <Card.Root span="wide" data-particles-avoid data-particles-perch>
      <Card.Badge>{content.state}</Card.Badge>
      <Card.Media>
        <PixelArt scene={content.scene} />
      </Card.Media>
      <Card.Title data-particles-perch>{content.title}</Card.Title>
      <Card.Description aria-live="polite">{note}</Card.Description>
      <div className="flex flex-wrap gap-2">
        {content.notes.map((item, index) => (
          <TagButton
            key={item.label}
            aria-pressed={picked === index}
            onClick={() => setPicked(index)}
          >
            {item.label}
          </TagButton>
        ))}
      </div>
    </Card.Root>
  );
}
