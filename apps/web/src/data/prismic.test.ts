import type { Content } from '@prismicio/client';
import { describe, expect, it } from 'vitest';

import { mockPortfolioContent as mock } from './mock/portfolio';
import {
  toHome,
  toInspiration,
  toProject,
  toSections,
  toSite,
} from './prismic';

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
              { type: 'paragraph', text: 'First', spans: [] },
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
      { type: 'narrative', heading: 'Overview', body: ['First'] },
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

describe('toSite', () => {
  it('keeps navigation and an empty headline from the fallback', () => {
    const site = toSite(
      doc<Content.GlobalsDocument>({
        data: {
          name: 'Vinny',
          site_title: null,
          site_description: null,
          brand_prefix: 'Vinny',
          brand_accent: 'Builds',
          brand_emoji: null,
          location: null,
          time_zone: null,
          email: null,
          contact_before: 'Let’s',
          contact_words: [{ word: null }],
          contact_after: null,
          social_links: [
            { platform: 'GitHub', link: webLink('https://github.com/x') },
            { platform: 'LinkedIn', link: emptyLink },
          ],
        },
      }),
      mock.site
    );

    expect(site.navigation).toBe(mock.site.navigation);
    expect(site.contactHeadline).toBe(mock.site.contactHeadline);
    expect(site.timeZone).toBe(mock.site.timeZone);
    expect(site.socialLinks).toEqual([
      {
        label: 'GitHub',
        platform: 'github',
        href: 'https://github.com/x',
        external: true,
      },
    ]);
  });
});

describe('toHome', () => {
  it('cycles the headline words and splits the story', () => {
    const home = toHome(
      doc<Content.HomepageDocument>({
        data: {
          headline_before: 'I’m a',
          headline_words: [
            { word: 'builder' },
            { word: ' ' },
            { word: 'coder' },
          ],
          headline_after: null,
          introduction: 'Hi',
          story: [
            { type: 'paragraph', text: 'One', spans: [] },
            { type: 'paragraph', text: 'Two', spans: [] },
          ],
          portrait: {},
          work_title: 'Work',
          work_intro: null,
          play_title: 'Play',
          play_intro: null,
          about_title: 'Story',
          about_intro: null,
          featured_title: null,
          featured_state: null,
          featured_prompt: null,
          featured_scene: 'pipeline',
          featured_notes: [],
          faq_eyebrow: null,
          faq_title: null,
          faq_intro: null,
          faq_greeting: null,
          faq_fallback: null,
        },
      }),
      mock.profile
    );

    expect(home.profile.headline.words).toEqual(['builder', ' ', 'coder']);
    expect(home.profile.story).toEqual(['One', 'Two']);
    expect(home.profile.portrait).toBeUndefined();
    expect(home.work).toEqual({ title: 'Work', intro: undefined });
  });
});

describe('toInspiration', () => {
  it('drops links without a URL and labels bare ones with it', () => {
    const group = toInspiration(
      doc<Content.InspirationGroupDocument>({
        data: {
          heading: 'Developers',
          links: [
            { label: null, link: webLink('https://t3.gg') },
            { label: 'Empty', link: emptyLink },
          ],
        },
      })
    );
    expect(group.items).toEqual([
      { label: 'https://t3.gg', href: 'https://t3.gg', external: true },
    ]);
  });
});
