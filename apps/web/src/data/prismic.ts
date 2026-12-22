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
  ProjectScenes,
  RichParagraph,
  RichSpan,
} from '@/types/content';

/*
 * Turns Prismic documents (models in customtypes/ and src/slices/) into the
 * shapes in types/content.ts, so components never see Prismic's fields.
 */

export type Text = prismic.KeyTextField;
export type Row<K extends string> = Record<K, Text>;

/** Everything entered in Prismic is real content, unlike the mock. */
export const verified = { status: 'verified' } as const;

/** A text field as a string; empty is "". */
export const text = (field: Text) => field ?? '';

/** A text field, or undefined when empty, for optional properties. */
export const optional = (field: Text) => field || undefined;

/**
 * A group, rich text or slice zone as an array. Prismic leaves out fields
 * a document never stored, e.g. one published before the field was added.
 */
export const list = <T>(items: readonly T[] | undefined): readonly T[] =>
  items ?? [];

/** One text column of a group as strings, skipping empty rows. */
export const column = <K extends string>(rows: readonly Row<K>[], key: K) =>
  list(rows)
    .map((row) => text(row[key]))
    .filter(Boolean);

/** Label and value rows, as project details and metrics use. */
const pairs = (rows: readonly Row<'label' | 'value'>[]) =>
  list(rows).map((row) => ({ label: text(row.label), value: text(row.value) }));

/** A rich text span as one of ours; spans we don't render are dropped. */
function span(node: prismic.RTInlineNode): RichSpan | undefined {
  const { start, end } = node;
  switch (node.type) {
    case 'strong':
    case 'em':
      return { type: node.type, start, end };
    case 'hyperlink': {
      const href = prismic.asLink(node.data) ?? undefined;
      return href ? { type: 'link', start, end, href } : undefined;
    }
    default:
      return undefined;
  }
}

/** Rich text as paragraphs that keep their bold, italic and links. */
export function rich(field: prismic.RichTextField): RichParagraph[] {
  return list(field).flatMap((node) => {
    if (!('text' in node) || !node.text) return [];
    const spans = node.spans.flatMap((s) => span(s) ?? []);
    return [{ text: node.text, spans }];
  });
}

/** Each rich text paragraph as plain text. */
const paragraphs = (field: prismic.RichTextField) =>
  list(field).flatMap((node) =>
    'text' in node && node.text ? [node.text] : []
  );

/** A link's URL, or undefined when empty. */
const url = (field: prismic.LinkField) => prismic.asLink(field) ?? undefined;

/** A headline whose middle word cycles; undefined without any word. */
export function headline(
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
          body: rich(slice.primary.body),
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

/** Linked documents by id, for resolving content relationships. */
export type Linked = ReadonlyMap<string, prismic.PrismicDocument>;

/**
 * The document a content relationship points to, if it is published and
 * of type `T`; an unpublished or deleted link resolves to nothing.
 */
export function follow<T extends prismic.PrismicDocument>(
  field: prismic.ContentRelationshipField | undefined,
  linked: Linked,
  type: T['type']
): T | undefined {
  if (!field || !prismic.isFilled.contentRelationship(field)) return undefined;
  const doc = linked.get(field.id);
  return doc?.type === type ? (doc as T) : undefined;
}

/** The documents a column of relationships points to, in the order listed. */
export function followAll<T extends prismic.PrismicDocument, K extends string>(
  rows: readonly Record<K, prismic.ContentRelationshipField>[] | undefined,
  key: K,
  linked: Linked,
  type: T['type']
): T[] {
  return list(rows).flatMap((row) => follow<T>(row[key], linked, type) ?? []);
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
    ...(data.scenes ? { scenes: data.scenes as ProjectScenes } : {}),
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

/** The side project picked as featured, as Play's wide card with notes. */
export function toFeatured({
  data,
}: Content.SideProjectDocument): PortfolioContent['featuredSideProject'] {
  return {
    title: text(data.title),
    state: text(data.state),
    prompt: text(data.prompt),
    scene: (data.scene ?? 'pipeline') as PixelScene,
    notes: list(data.notes).map((row) => ({
      label: text(row.label),
      note: text(row.note),
    })),
  };
}

/** A book, with notes or only a link to read more. */
export function toRead({
  uid,
  data,
}: Content.ReadDocument): PortfolioContent['reading'][number] {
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
    hasNotes: Boolean(
      text(data.why) || text(data.applying) || list(data.lessons).length
    ),
  };
}

/** A note page as a note. */
export function toNote({
  uid,
  data,
}: Content.NoteDocument): PortfolioContent['notes'][number] {
  return {
    ...verified,
    slug: uid,
    title: text(data.title),
    body: paragraphs(data.body),
    href: url(data.link),
    image: image(data.image),
  };
}

/** A Current page's title and intro. */
const copy = (data: { title: Text; intro: Text }) => ({
  title: text(data.title),
  intro: optional(data.intro),
});

/** Current inspiration's groups of links, dropping rows without a URL. */
export function toInspiration({
  data,
}: Content.CurrentInspirationDocument): PortfolioContent['inspiration'] {
  return list(data.groups).map((group) => ({
    ...verified,
    heading: text(group.heading),
    items: list(group.links).flatMap((row) => {
      const href = url(row.link);
      return href
        ? [{ label: text(row.label) || href, href, external: true }]
        : [];
    }),
  }));
}

/** What the Home document's slices fill. */
export type HomeContent = Omit<PortfolioContent, 'site' | 'faq'> & {
  faq: Pick<PortfolioContent['faq'], 'eyebrow' | 'title' | 'intro'>;
};

const noCopy = { title: '', intro: undefined };

/** Home before any slice fills it: every section empty. */
const emptyHome = (): HomeContent => ({
  profile: {
    ...verified,
    headline: { before: '', words: [''], after: '' },
    introduction: '',
    story: [],
  },
  work: noCopy,
  projects: [],
  play: noCopy,
  sideProjects: [],
  reading: [],
  notes: [],
  inspiration: [],
  collections: {
    reading: { title: 'Current reads' },
    notes: { title: 'Current notes' },
    inspiration: { title: 'Current inspiration' },
  },
  about: noCopy,
  experience: [],
  awards: [],
  faq: { eyebrow: '', title: '', intro: '' },
});

const timeline = (
  rows: readonly Row<'title' | 'subtitle' | 'period'>[]
): PortfolioContent['experience'] =>
  list(rows).map((row) => ({
    ...verified,
    title: text(row.title),
    subtitle: text(row.subtitle),
    period: text(row.period),
  }));

/**
 * The Home document's slices as the page's sections. Linked documents
 * come from `linked`; a link to an unpublished document is skipped, and a
 * section whose slice is missing stays empty.
 */
export function toHome(
  { data }: Content.HomepageDocument,
  linked: Linked
): HomeContent {
  const home = emptyHome();

  for (const slice of list(data.slices)) {
    switch (slice.slice_type) {
      case 'hero':
        home.profile = {
          ...home.profile,
          headline:
            headline(
              slice.primary.headline_before,
              slice.primary.headline_words,
              slice.primary.headline_after
            ) ?? home.profile.headline,
          introduction: text(slice.primary.introduction),
        };
        break;
      case 'work':
        home.work = {
          title: text(slice.primary.title),
          intro: optional(slice.primary.intro),
        };
        home.projects = followAll<Content.ProjectDocument, 'project'>(
          slice.primary.projects,
          'project',
          linked,
          'project'
        ).map(toProject);
        break;
      case 'play': {
        home.play = {
          title: text(slice.primary.title),
          intro: optional(slice.primary.intro),
        };
        home.sideProjects = followAll<
          Content.SideProjectDocument,
          'side_project'
        >(
          slice.primary.side_projects,
          'side_project',
          linked,
          'side_project'
        ).map(toSideProject);
        const featured = follow<Content.SideProjectDocument>(
          slice.primary.featured,
          linked,
          'side_project'
        );
        if (featured) home.featuredSideProject = toFeatured(featured);
        const reads = follow<Content.CurrentReadsDocument>(
          slice.primary.reads,
          linked,
          'current_reads'
        );
        if (reads) {
          home.collections = { ...home.collections, reading: copy(reads.data) };
          home.reading = followAll<Content.ReadDocument, 'read'>(
            reads.data.reads,
            'read',
            linked,
            'read'
          ).map(toRead);
        }
        const inspiration = follow<Content.CurrentInspirationDocument>(
          slice.primary.inspiration,
          linked,
          'current_inspiration'
        );
        if (inspiration) {
          home.collections = {
            ...home.collections,
            inspiration: copy(inspiration.data),
          };
          home.inspiration = toInspiration(inspiration);
        }
        const notes = follow<Content.CurrentNotesDocument>(
          slice.primary.notes,
          linked,
          'current_notes'
        );
        if (notes) {
          home.collections = { ...home.collections, notes: copy(notes.data) };
          home.notes = followAll<Content.NoteDocument, 'note'>(
            notes.data.notes,
            'note',
            linked,
            'note'
          ).map(toNote);
        }
        break;
      }
      case 'about':
        home.about = {
          title: text(slice.primary.title),
          intro: optional(slice.primary.intro),
        };
        home.profile = {
          ...home.profile,
          story: paragraphs(slice.primary.story),
          portrait: image(slice.primary.portrait),
        };
        home.experience = timeline(slice.primary.experience);
        home.awards = timeline(slice.primary.awards);
        break;
      case 'faq':
        home.faq = {
          eyebrow: text(slice.primary.eyebrow),
          title: text(slice.primary.title),
          intro: text(slice.primary.description),
        };
        break;
    }
  }

  return home;
}
