import type { RichTextField } from '@prismicio/client';
import { describe, expect, it } from 'vitest';

import { toAnswerText } from './answer-text';

const field = (blocks: object[]) => blocks as RichTextField;

describe('toAnswerText', () => {
  it('writes web links as [label](url) and keeps the text around them', () => {
    expect(
      toAnswerText(
        field([
          {
            type: 'paragraph',
            text: 'See his Spotify now.',
            spans: [
              {
                type: 'hyperlink',
                start: 8,
                end: 15,
                data: { link_type: 'Web', url: 'https://spotify.com/x' },
              },
            ],
          },
        ])
      )
    ).toBe('See his [Spotify](https://spotify.com/x) now.');
  });

  it('puts each block on its own line and marks list items', () => {
    expect(
      toAnswerText(
        field([
          { type: 'paragraph', text: 'Top five:', spans: [] },
          {
            type: 'list-item',
            text: 'Focus',
            spans: [{ type: 'strong', start: 0, end: 5 }],
          },
          { type: 'list-item', text: 'Learner', spans: [] },
        ])
      )
    ).toBe('Top five:\n- Focus\n- Learner');
  });

  it('writes images as ![alt](url), without brackets in the alt', () => {
    expect(
      toAnswerText(
        field([
          { type: 'paragraph', text: 'His desk:', spans: [] },
          {
            type: 'image',
            url: 'https://images.prismic.io/u9hlwc49/desk.jpg?auto=format',
            alt: 'His [home] desk',
            copyright: null,
            dimensions: { width: 1200, height: 800 },
            edit: { x: 0, y: 0, zoom: 1, background: 'transparent' },
            id: 'desk',
          },
        ])
      )
    ).toBe(
      'His desk:\n![His home desk](https://images.prismic.io/u9hlwc49/desk.jpg?auto=format)'
    );
  });
});
