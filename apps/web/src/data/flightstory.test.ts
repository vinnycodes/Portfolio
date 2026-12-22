import type { Content } from '@prismicio/client';
import { describe, expect, it } from 'vitest';

import { rich, toFlightStory } from './flightstory';

/** A document with only the fields a mapper reads. */
const doc = <T>(fields: object) => fields as T;

const link = (id: string) => ({ link_type: 'Document', id, isBroken: false });

describe('rich', () => {
  it('keeps bold, italic and web links, and skips empty paragraphs', () => {
    const paragraphs = rich(
      doc<Parameters<typeof rich>[0]>([
        {
          type: 'paragraph',
          text: 'Bold and a link',
          spans: [
            { type: 'strong', start: 0, end: 4 },
            {
              type: 'hyperlink',
              start: 11,
              end: 15,
              data: { link_type: 'Web', url: 'https://example.com' },
            },
            { type: 'label', start: 5, end: 8, data: { label: 'x' } },
          ],
        },
        { type: 'paragraph', text: '', spans: [] },
      ])
    );
    expect(paragraphs).toEqual([
      {
        text: 'Bold and a link',
        spans: [
          { type: 'strong', start: 0, end: 4 },
          { type: 'link', start: 11, end: 15, href: 'https://example.com' },
        ],
      },
    ]);
  });
});

describe('toFlightStory', () => {
  const highlight = doc<Content.FsProjectDocument>({
    id: 'h1',
    type: 'fs_project',
    uid: 'cache-first',
    data: {
      title: 'Six figures off the bill',
      summary: 'Caching',
      parent: { ...link('p1'), type: 'project', uid: 'meltwater' },
      scene: 'cache-first',
      tags: [{ tag: 'Caching' }],
      transition: 'curtain',
      slices: [],
    },
  });
  const linked = new Map([[highlight.id, highlight]]);

  it('maps the hero, work highlights and the shared About slice', () => {
    const { home, flightStory } = toFlightStory(
      doc<Content.FlightstoryDocument>({
        data: {
          slices: [
            {
              slice_type: 'fs_hero',
              primary: {
                kicker: 'I TURN',
                lines: [{ line: 'IDEAS' }, { line: 'INTO' }],
                last_words: [{ word: 'PRODUCTS' }, { word: 'LAUNCHES' }],
                headline_before: 'I am a',
                headline_words: [{ word: 'builder' }],
                headline_after: '.',
                lede: 'Hello',
                primary_label: 'Try',
                secondary_label: 'See',
                location: 'Los Angeles',
                cards: [{ label: 'WORK', caption: null, target: 'work' }],
              },
            },
            {
              slice_type: 'fs_work',
              primary: {
                title: 'Work',
                intro: null,
                projects: [],
                highlights: [
                  { highlight: link('h1') },
                  { highlight: link('gone') },
                ],
              },
            },
            {
              slice_type: 'about',
              primary: { title: 'Story', intro: null, story: [] },
            },
          ],
        },
      }),
      linked
    );

    expect(flightStory.hero).toMatchObject({
      kicker: 'I TURN',
      lines: ['IDEAS', 'INTO'],
      lastWords: ['PRODUCTS', 'LAUNCHES'],
      cards: [{ label: 'WORK', caption: undefined, target: 'work' }],
    });
    expect(home.profile.introduction).toBe('Hello');
    expect(home.profile.headline.words).toEqual(['builder']);
    expect(flightStory.highlights).toMatchObject([
      { slug: 'cache-first', parent: 'meltwater', tags: ['Caching'] },
    ]);
    expect(home.about.title).toBe('Story');
  });

  it('leaves every section empty without slices', () => {
    const { flightStory } = toFlightStory(
      doc<Content.FlightstoryDocument>({ data: { slices: [] } }),
      new Map()
    );
    expect(flightStory.why.eras).toEqual([]);
    expect(flightStory.hero.lastWords).toEqual(['']);
  });
});
