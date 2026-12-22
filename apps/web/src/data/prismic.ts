import * as prismic from '@prismicio/client';
import type { Content } from '@prismicio/client';

import type {
  CaseStudySection,
  CaseStudyTransition,
  HeadlineContent,
  ImageContent,
  PixelScene,
  PortfolioContent,
  ProjectContent,
  ProjectImage,
} from '@/types/content';

/*
 * Turns Prismic documents (models in customtypes/ and src/slices/) into the
 * shapes in types/content.ts, so components never see Prismic's fields.
 */

type Text = prismic.KeyTextField;
type Row<K extends string> = Record<K, Text>;

/** Everything entered in Prismic is real content, unlike the mock. */
const verified = { status: 'verified' } as const;

/** A text field as a string; empty is "". */
const text = (field: Text) => field ?? '';

/** A text field, or undefined when empty, for optional properties. */
const optional = (field: Text) => field || undefined;

/**
 * A group, rich text or slice zone as an array. Prismic leaves out fields
 * a document never stored, e.g. one published before the field was added.
 */
const list = <T>(items: readonly T[] | undefined): readonly T[] => items ?? [];

/** One text column of a group as strings, skipping empty rows. */
const column = <K extends string>(rows: readonly Row<K>[], key: K) =>
  list(rows)
    .map((row) => text(row[key]))
    .filter(Boolean);

/** Label and value rows, as project details and metrics use. */
const pairs = (rows: readonly Row<'label' | 'value'>[]) =>
  list(rows).map((row) => ({ label: text(row.label), value: text(row.value) }));

/** Each rich text paragraph as plain text. */
const paragraphs = (field: prismic.RichTextField) =>
  list(field).flatMap((node) =>
    'text' in node && node.text ? [node.text] : []
  );

/** A link's URL, or undefined when empty. */
const url = (field: prismic.LinkField) => prismic.asLink(field) ?? undefined;

/** A headline whose middle word cycles; undefined without any word. */
function headline(
  before: Text,
  rows: readonly Row<'word'>[],
  after: Text
): HeadlineContent | undefined {
  const [first, ...rest] = column(rows, 'word');
  if (!first) return undefined;
  return { before: text(before), words: [first, ...rest], after: text(after) };
}

/** An image with its size; alt is set in Prismic's media library. */
function image(field: prismic.ImageField): ImageContent | undefined {
  if (!prismic.isFilled.image(field)) return undefined;
  const { url: src, alt, dimensions } = field;
  return { src, alt: alt ?? '', ...dimensions };
}

/** Screenshot rows that have an image. */
function screenshots(
  rows: readonly {
    image: prismic.ImageField;
    caption: Text;
    focal_point: ProjectImage['focalPoint'];
  }[]
): ProjectImage[] {
  return list(rows).flatMap((row) => {
    const img = image(row.image);
    if (!img) return [];
    return [
      { ...img, caption: optional(row.caption), focalPoint: row.focal_point },
    ];
  });
}

/** Case-study slices as sections, in the order they were stacked. */
export function toSections(
  slices: readonly (
    | Content.NarrativeSlice
    | Content.ListSlice
    | Content.MetricsSlice
    | Content.GallerySlice
  )[]
): CaseStudySection[] {
  return list(slices).map((slice): CaseStudySection => {
    const heading = text(slice.primary.heading);
    switch (slice.slice_type) {
      case 'narrative':
        return {
          type: 'narrative',
          heading,
          body: paragraphs(slice.primary.body),
        };
      case 'list':
        return {
          type: 'list',
          heading,
          items: column(slice.primary.items, 'item'),
        };
      case 'metrics':
        return { type: 'metrics', heading, items: pairs(slice.primary.items) };
      case 'gallery':
        return {
          type: 'gallery',
          heading,
          images: screenshots(slice.primary.images),
        };
    }
  });
}

/**
 * Site settings from Globals. Navigation stays in code (its ids are the
 * page's sections) and comes from `site` with anything left empty.
 */
export function toSite(
  { data }: Content.GlobalsDocument,
  site: PortfolioContent['site']
): PortfolioContent['site'] {
  return {
    ...site,
    ...verified,
    name: text(data.name),
    brand: {
      prefix: text(data.brand_prefix),
      accent: text(data.brand_accent),
      emoji: text(data.brand_emoji),
    },
    title: text(data.site_title),
    description: text(data.site_description),
    location: text(data.location),
    timeZone: data.time_zone || site.timeZone,
    email: text(data.email),
    contactHeadline:
      headline(data.contact_before, data.contact_words, data.contact_after) ??
      site.contactHeadline,
    socialLinks: list(data.social_links).flatMap((row) => {
      const href = url(row.link);
      const platform = row.platform === 'GitHub' ? 'github' : 'linkedin';
      return href
        ? [{ label: row.platform, platform, href, external: true }]
        : [];
    }),
  };
}

/** The parts of the page the Home document fills. */
export type HomeContent = Pick<
  PortfolioContent,
  'profile' | 'work' | 'play' | 'about' | 'featuredSideProject'
> & { faq: Omit<PortfolioContent['faq'], 'entries'> };

/** The Home document; an empty headline keeps `profile`'s. */
export function toHome(
  { data }: Content.HomepageDocument,
  profile: PortfolioContent['profile']
): HomeContent {
  return {
    profile: {
      ...verified,
      headline:
        headline(
          data.headline_before,
          data.headline_words,
          data.headline_after
        ) ?? profile.headline,
      introduction: text(data.introduction),
      story: paragraphs(data.story),
      portrait: image(data.portrait),
    },
    work: { title: text(data.work_title), intro: optional(data.work_intro) },
    play: { title: text(data.play_title), intro: optional(data.play_intro) },
    about: { title: text(data.about_title), intro: optional(data.about_intro) },
    featuredSideProject: {
      title: text(data.featured_title),
      state: text(data.featured_state),
      prompt: text(data.featured_prompt),
      scene: (data.featured_scene ?? 'pipeline') as PixelScene,
      notes: list(data.featured_notes).map((row) => ({
        label: text(row.label),
        note: text(row.note),
      })),
    },
    faq: {
      eyebrow: text(data.faq_eyebrow),
      title: text(data.faq_title),
      intro: text(data.faq_intro),
      greeting: text(data.faq_greeting),
      fallback: text(data.faq_fallback),
    },
  };
}

/** A project, opening as a case study, an external link or an archive. */
export function toProject({
  uid,
  data,
}: Content.ProjectDocument): ProjectContent {
  const base = {
    ...verified,
    slug: uid,
    title: text(data.title),
    tagline: text(data.tagline),
    summary: text(data.summary),
    meta: pairs(data.meta),
    images: screenshots(data.images),
  };
  const href = url(data.link);
  if (data.presentation === 'External link' && href) {
    return { ...base, presentation: 'external', href };
  }
  if (data.presentation === 'Archived') {
    return { ...base, presentation: 'archived', archiveHref: href };
  }
  return {
    ...base,
    presentation: 'case-study',
    transition: data.transition as CaseStudyTransition,
    caseStudy: toSections(data.slices),
  };
}

export function toSideProject({
  uid,
  data,
}: Content.SideProjectDocument): PortfolioContent['sideProjects'][number] {
  return {
    ...verified,
    slug: uid,
    title: text(data.title),
    summary: text(data.summary),
    state: text(data.state),
    tags: column(data.tags, 'tag'),
    scene: (data.scene ?? 'peer-to-peer') as PixelScene,
    transition: data.transition as CaseStudyTransition,
    caseStudy: toSections(data.slices),
  };
}

export function toBook({
  uid,
  data,
}: Content.BookDocument): PortfolioContent['reading'][number] {
  return {
    ...verified,
    slug: uid,
    title: text(data.title),
    author: optional(data.author),
    href: url(data.link),
    note: text(data.note),
    why: text(data.why),
    lessons: column(data.lessons, 'lesson'),
    applying: text(data.applying),
  };
}

export function toTimelineEntry({
  data,
}: Content.TimelineEntryDocument): PortfolioContent['experience'][number] {
  const { title, subtitle, period } = data;
  return {
    ...verified,
    title: text(title),
    subtitle: text(subtitle),
    period: text(period),
  };
}

export function toInspiration({
  data,
}: Content.InspirationGroupDocument): PortfolioContent['inspiration'][number] {
  return {
    ...verified,
    heading: text(data.heading),
    items: list(data.links).flatMap((row) => {
      const href = url(row.link);
      return href
        ? [{ label: text(row.label) || href, href, external: true }]
        : [];
    }),
  };
}
