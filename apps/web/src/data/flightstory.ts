import * as prismic from '@prismicio/client';
import type { Content } from '@prismicio/client';

import type {
  CaseStudyTransition,
  FlightStorySections,
  HeroButton,
  HighlightContent,
  HighlightScene,
  RichParagraph,
  RichSpan,
} from '@/types/content';

import {
  column,
  followAll,
  type HomeContent,
  headline,
  type Linked,
  list,
  optional,
  text,
  toHome,
  toProject,
  toSections,
  toSideProject,
  verified,
} from './prismic';

/*
 * Turns the FlightStory document (customtypes/flightstory, slices prefixed
 * fs_) into the FlightStory page's content. The About and FAQ slices are
 * shared with Home, so {@link toHome} maps them.
 */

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

/**
 * A hero button from a Prismic Link field: its text is the label and its
 * URL the destination. A link left empty goes to `fallback`, the section
 * the button pointed at before it was editable.
 */
export function button(field: prismic.LinkField, fallback: string): HeroButton {
  return {
    label: field.text ?? '',
    href: prismic.asLink(field) ?? fallback,
    newTab: 'target' in field && field.target === '_blank',
  };
}

/** An FS Project as a highlight under its parent project. */
export function toHighlight({
  uid,
  data,
}: Content.FsProjectDocument): HighlightContent {
  const parent = prismic.isFilled.contentRelationship(data.parent)
    ? data.parent.uid
    : undefined;
  return {
    ...verified,
    slug: uid,
    title: text(data.title),
    summary: text(data.summary),
    parent: parent ?? undefined,
    scene: (data.scene ?? 'cache-first') as HighlightScene,
    tags: column(data.tags, 'tag'),
    transition: data.transition as CaseStudyTransition,
    caseStudy: toSections(data.slices),
  };
}

/** FlightStory's own sections before any slice fills them. */
const emptySections = (): FlightStorySections => ({
  hero: {
    kicker: '',
    lines: [],
    lastWords: [''],
    primary: { label: '', href: '#brief', newTab: false },
    secondary: { label: '', href: '#work', newTab: false },
    location: '',
    cards: [],
  },
  why: { title: '', quote: '', eras: [] },
  brief: { title: '', footnote: '' },
  highlights: [],
  role: { title: '', rows: [] },
  culture: { title: '', questions: [] },
  pitch: { name: '', intro: [] },
  lab: { title: '', intro: '' },
});

/** What the FlightStory document fills. */
export interface FlightStoryParts {
  /** The sections shared with Home, which the existing components render. */
  home: HomeContent;
  flightStory: FlightStorySections;
}

/**
 * The FlightStory document's slices as the page's sections. Linked
 * documents come from `linked`; a link to an unpublished document is
 * skipped, and a section whose slice is missing stays empty.
 *
 * @see {@link toHome} for the About and FAQ slices.
 */
export function toFlightStory(
  { data }: Content.FlightstoryDocument,
  linked: Linked
): FlightStoryParts {
  const slices = list(data.slices);
  const shared = slices.filter(
    (slice) => slice.slice_type === 'about' || slice.slice_type === 'faq'
  );
  const home = toHome(
    { data: { slices: shared } } as unknown as Content.HomepageDocument,
    linked
  );
  const fs = emptySections();

  for (const slice of slices) {
    switch (slice.slice_type) {
      case 'fs_hero': {
        const p = slice.primary;
        const [last, ...more] = column(p.last_words, 'word');
        fs.hero = {
          kicker: text(p.kicker),
          lines: column(p.lines, 'line'),
          lastWords: last ? [last, ...more] : fs.hero.lastWords,
          primary: button(p.primary, '#brief'),
          secondary: button(p.secondary, '#work'),
          location: text(p.location),
          cards: list(p.cards).map((card) => ({
            label: text(card.label),
            caption: optional(card.caption),
            target: card.target,
          })),
        };
        home.profile = {
          ...home.profile,
          headline:
            headline(p.headline_before, p.headline_words, p.headline_after) ??
            home.profile.headline,
          introduction: text(p.lede),
        };
        break;
      }
      case 'fs_why':
        fs.why = {
          title: text(slice.primary.title),
          quote: text(slice.primary.quote),
          eras: list(slice.primary.eras).map((era) => ({
            label: text(era.label),
            name: text(era.name),
            text: text(era.text),
          })),
        };
        break;
      case 'fs_brief':
        fs.brief = {
          title: text(slice.primary.title),
          intro: optional(slice.primary.intro),
          footnote: text(slice.primary.footnote),
        };
        break;
      case 'fs_work':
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
        fs.highlights = followAll<Content.FsProjectDocument, 'highlight'>(
          slice.primary.highlights,
          'highlight',
          linked,
          'fs_project'
        ).map(toHighlight);
        break;
      case 'fs_role':
        fs.role = {
          title: text(slice.primary.title),
          intro: optional(slice.primary.intro),
          rows: list(slice.primary.rows).map((row) => ({
            heading: text(row.heading),
            text: rich(row.text),
          })),
        };
        break;
      case 'fs_culture':
        fs.culture = {
          title: text(slice.primary.title),
          intro: optional(slice.primary.intro),
          questions: list(slice.primary.questions).map((row) => ({
            question: text(row.question),
            answer: rich(row.answer),
          })),
        };
        break;
      case 'fs_concept': {
        const p = slice.primary;
        // fs_concept carries the StevensNotes pitch the brief builds,
        // then the lab: its title, and its intro in side_projects_title.
        fs.pitch = { name: text(p.name), intro: rich(p.intro) };
        fs.lab = {
          title: text(p.title),
          intro: text(p.side_projects_title),
        };
        home.play = { title: text(p.title) };
        home.sideProjects = followAll<
          Content.SideProjectDocument,
          'side_project'
        >(p.side_projects, 'side_project', linked, 'side_project').map(
          toSideProject
        );
        break;
      }
    }
  }

  return { home, flightStory: fs };
}
