import type { Content } from '@prismicio/client';
import { describe, expect, it } from 'vitest';

import { toHome, toInspiration, toProject, toSections } from './prismic';

/** A document with only the fields a mapper reads. */
const doc = <T>(fields: object) => fields as T;

const image = {
  url: 'https://images.prismic.io/repo/shot.png',
  alt: 'Screenshot',
  dimensions: { width: 1280, height: 800 },
  copyright: null,
  edit: { x: 0, y: 0, zoom: 1, background: 'transparent' },
  id: 'img',
};
const webLink = (url: string) => ({ link_type: 'Web', url });
const emptyLink = { link_type: 'Any' };

describe('toSections', () => {
  it('maps each slice type and skips empty rows', () => {
    const sections = toSections(
      doc<Parameters<typeof toSections>[0]>([
        {
          slice_type: 'narrative',
          primary: {
            heading: 'Overview',
            body: [
              {
                type: 'paragraph',
                text: 'First',
                spans: [{ type: 'strong', start: 0, end: 5 }],
              },
              { type: 'paragraph', text: '', spans: [] },
            ],
          },
        },
        {
          slice_type: 'list',
          primary: { heading: null, items: [{ item: 'One' }, { item: null }] },
        },
        {
          slice_type: 'metrics',
          primary: {
            heading: 'Numbers',
            items: [{ label: 'Faster', value: '2x' }],
          },
        },
        {
          slice_type: 'gallery',
          primary: {
            heading: 'Shots',
            images: [
              { image, caption: null, focal_point: 'top' },
              { image: {}, caption: 'Empty', focal_point: 'center' },
            ],
          },
        },
      ])
    );

    expect(sections).toEqual([
      {
        type: 'narrative',
        heading: 'Overview',
        body: [
          { text: 'First', spans: [{ type: 'strong', start: 0, end: 5 }] },
        ],
      },
      { type: 'list', heading: '', items: ['One'] },
      {
        type: 'metrics',
        heading: 'Numbers',
        items: [{ label: 'Faster', value: '2x' }],
      },
      {
        type: 'gallery',
        heading: 'Shots',
        images: [
          {
            src: image.url,
            alt: 'Screenshot',
            width: 1280,
            height: 800,
            caption: undefined,
            focalPoint: 'top',
          },
        ],
      },
    ]);
  });
});

describe('toProject', () => {
  const project = (data: object) =>
    toProject(
      doc<Content.ProjectDocument>({
        uid: 'meltwater',
        data: {
          title: 'Meltwater',
          tagline: null,
          summary: 'Summary',
          meta: [{ label: 'Role', value: 'Lead' }],
          images: [],
          link: emptyLink,
          transition: 'curtain',
          slices: [],
          presentation: 'Case study',
          ...data,
        },
      })
    );

  it('opens as a case study by default', () => {
    expect(project({})).toMatchObject({
      status: 'verified',
      slug: 'meltwater',
      tagline: '',
      presentation: 'case-study',
      transition: 'curtain',
      caseStudy: [],
    });
  });

  it('opens a link when it has one', () => {
    const external = project({
      presentation: 'External link',
      link: webLink('https://example.com'),
    });
    expect(external).toMatchObject({
      presentation: 'external',
      href: 'https://example.com',
    });
  });

  it('stays a case study when an external link is empty', () => {
    expect(project({ presentation: 'External link' }).presentation).toBe(
      'case-study'
    );
  });
});

const relation = (id: string, type: string) => ({
  link_type: 'Document',
  id,
  type,
  tags: [],
  lang: 'en-us',
  isBroken: false,
});
const project = (id: string, uid: string) => ({
  id,
  uid,
  type: 'project',
  data: {
    title: uid,
    tagline: null,
    summary: null,
    meta: [],
    images: [],
    link: emptyLink,
    transition: 'circle',
    slices: [],
    presentation: 'Case study',
  },
});

describe('toHome', () => {
  const slice = (slice_type: string, primary: object) => ({
    slice_type,
    primary,
  });
  const home = (slices: object[], linked: object[] = []) =>
    toHome(
      doc<Content.HomepageDocument>({ data: { slices } }),
      new Map(linked.map((d) => [(d as { id: string }).id, d])) as never
    );

  it('lists linked projects in the order of the Work slice', () => {
    const content = home(
      [
        slice('work', {
          title: 'Work',
          intro: null,
          projects: [
            { project: relation('b', 'project') },
            { project: relation('missing', 'project') },
            { project: relation('a', 'project') },
          ],
        }),
      ],
      [project('a', 'first'), project('b', 'second')]
    );

    expect(content.work).toEqual({ title: 'Work', intro: undefined });
    expect(content.projects?.map((p) => p.slug)).toEqual(['second', 'first']);
  });

  it('fills the hero and about, leaving the headline empty without words', () => {
    const content = home([
      slice('hero', {
        headline_before: 'I’m a',
        headline_words: [{ word: null }],
        headline_after: null,
        introduction: 'Hi',
      }),
      slice('about', {
        title: 'Story',
        intro: null,
        story: [
          { type: 'paragraph', text: 'One', spans: [] },
          { type: 'paragraph', text: 'Two', spans: [] },
        ],
        portrait: { ...image },
        experience: [{ title: 'Meltwater', subtitle: 'Lead', period: '2024' }],
        awards: [],
      }),
    ]);

    expect(content.profile.headline).toEqual({
      before: '',
      words: [''],
      after: '',
    });
    expect(content.profile.introduction).toBe('Hi');
    expect(content.profile.story).toEqual(['One', 'Two']);
    expect(content.profile.portrait?.src).toBe(image.url);
    expect(content.experience[0]).toMatchObject({ title: 'Meltwater' });
    expect(content.awards).toEqual([]);
  });

  it('leaves sections without a slice empty', () => {
    const content = home([
      slice('faq', { eyebrow: 'FAQ', title: 'Ask', description: 'Hi' }),
    ]);
    expect(content.faq).toEqual({ eyebrow: 'FAQ', title: 'Ask', intro: 'Hi' });
    expect(content.work).toEqual({ title: '', intro: undefined });
    expect(content.projects).toEqual([]);
    expect(content.featuredSideProject).toBeUndefined();
  });
});

describe('toInspiration', () => {
  it('drops links without a URL and labels bare ones with it', () => {
    const groups = toInspiration(
      doc<Content.CurrentInspirationDocument>({
        data: {
          groups: [
            {
              heading: 'Developers',
              links: [
                { label: null, link: webLink('https://t3.gg') },
                { label: 'Empty', link: emptyLink },
              ],
            },
          ],
        },
      })
    );
    expect(groups).toEqual([
      {
        status: 'verified',
        heading: 'Developers',
        items: [
          { label: 'https://t3.gg', href: 'https://t3.gg', external: true },
        ],
      },
    ]);
  });
});
