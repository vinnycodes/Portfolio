import { cache } from 'react';

import {
  INSPIRATION_HREF,
  NOTES_HREF,
  READING_HREF,
  bookHref,
  noteHref,
  workHref,
} from '@/lib/routes';
import type {
  CaseStudySection,
  CaseStudyTransition,
  FlightStorySections,
  HighlightScene,
  PixelScene,
  PortfolioContent,
  ProjectImage,
  ProjectMeta,
  ProjectScenes,
  ReadingItem,
} from '@/types/content';

import { getPortfolioContent } from './portfolio';

/**
 * One case study, whatever it came from (project, side project, book,
 * note, or a Current reads, notes or inspiration page), ready for components/case-study/CaseStudy.tsx.
 */
export interface CaseStudyContent {
  /** Its own page, and the address shown while the overlay is open. */
  href: string;
  transition: CaseStudyTransition;
  eyebrow: string;
  title: string;
  intro: string;
  meta?: readonly ProjectMeta[];
  tags?: readonly string[];
  /** Beside the title; `initial` is the title's first letter on a gradient. */
  media?:
    | { kind: 'image'; image: ProjectImage }
    | { kind: 'scene'; scene: PixelScene }
    | { kind: 'highlight'; scene: HighlightScene }
    | { kind: 'project-scene'; set: ProjectScenes }
    | { kind: 'initial' };
  sections: readonly CaseStudySection[];
  /** Screenshots after the sections. */
  gallery: readonly ProjectImage[];
  /** Pixel scenes in place of the gallery's screenshots. */
  scenes?: ProjectScenes;
  /** Paragraphs under the header, without a section heading; notes only. */
  body?: readonly string[];
  /** Cards linking to other pages; the list pages only. */
  entries?: readonly CaseStudyEntry[];
  /** Somewhere to read more, after the intro; books only. */
  moreHref?: string;
  /** The overlay's close button. Defaults to "Close". */
  closeLabel?: string;
}

/** A card on a list page: a book, a note, or a book with only a link. */
export interface CaseStudyEntry {
  tag: string;
  title: string;
  href: string;
  /** Opens in a new tab instead of a case study. */
  external?: boolean;
  subtitle?: string;
  summary?: string;
  points?: readonly string[];
}

/**
 * Where a book leads: its notes page, or straight to its link when it
 * has no notes. Undefined when it has neither.
 */
export function bookLink(
  book: ReadingItem
): { href: string; external: boolean } | undefined {
  if (book.hasNotes) return { href: bookHref(book.slug), external: false };
  return book.href ? { href: book.href, external: true } : undefined;
}

/** Used by cards that don't choose one (design: DEF). */
const DEFAULT_TRANSITION: CaseStudyTransition = 'circle';

/**
 * Maps all portfolio content that has a case study to one shape, with
 * FlightStory's highlights when the page has them.
 */
export function toCaseStudies(
  content: PortfolioContent & { flightStory?: FlightStorySections }
): CaseStudyContent[] {
  const projects = content.projects.flatMap((project): CaseStudyContent[] => {
    if (project.presentation !== 'case-study') return [];
    const [image] = project.images;
    return [
      {
        href: workHref(project.slug),
        transition: project.transition ?? DEFAULT_TRANSITION,
        eyebrow: project.tagline,
        title: project.title,
        // The design leads with the tagline twice; the summary says more.
        intro: project.summary,
        meta: project.meta,
        media: project.scenes
          ? { kind: 'project-scene', set: project.scenes }
          : image
            ? { kind: 'image', image }
            : { kind: 'initial' },
        sections: project.caseStudy,
        gallery: project.images,
        scenes: project.scenes,
      },
    ];
  });

  const sideProjects = content.sideProjects.map(
    (project): CaseStudyContent => ({
      href: workHref(project.slug),
      transition: project.transition ?? DEFAULT_TRANSITION,
      eyebrow: project.state,
      title: project.title,
      intro: project.summary,
      tags: project.tags,
      media: { kind: 'scene', scene: project.scene },
      sections: project.caseStudy,
      gallery: [],
    })
  );

  // FlightStory's highlights: one piece of a job each, its project as
  // the eyebrow and its scene beside the title, as on its card.
  const highlights = (content.flightStory?.highlights ?? []).map(
    (highlight): CaseStudyContent => ({
      href: workHref(highlight.slug),
      transition: highlight.transition ?? DEFAULT_TRANSITION,
      eyebrow:
        content.projects.find((p) => p.slug === highlight.parent)?.title ??
        'Highlight',
      title: highlight.title,
      intro: highlight.summary,
      tags: highlight.tags,
      media: { kind: 'highlight', scene: highlight.scene },
      sections: highlight.caseStudy,
      gallery: [],
    })
  );

  const books = content.reading
    .filter((book) => book.hasNotes)
    .map((book): CaseStudyContent => ({
      href: bookHref(book.slug),
      transition: 'expand',
      eyebrow: 'Book notes',
      title: book.title,
      intro: book.author ? `By ${book.author}. ${book.note}` : book.note,
      moreHref: book.href,
      sections: [
        {
          type: 'narrative',
          heading: 'Why I picked it up',
          body: [{ text: book.why, spans: [] }],
        },
        { type: 'list', heading: 'Key lessons', items: book.lessons },
        {
          type: 'narrative',
          heading: 'How I am applying it',
          body: [{ text: book.applying, spans: [] }],
        },
      ],
      gallery: [],
      closeLabel: 'Back',
    }));

  const notes = content.notes.map((note): CaseStudyContent => {
    const [lead = '', ...body] = note.body;
    return {
      href: noteHref(note.slug),
      transition: 'expand',
      eyebrow: 'Note',
      title: note.title,
      intro: lead,
      body,
      moreHref: note.href,
      media: note.image ? { kind: 'image', image: note.image } : undefined,
      sections: [],
      gallery: [],
      closeLabel: 'Back',
    };
  });

  const { collections } = content;

  const lists: CaseStudyContent[] = [
    {
      href: READING_HREF,
      transition: 'slide-over',
      eyebrow: 'Lessons',
      title: collections.reading.title,
      intro: collections.reading.intro ?? '',
      sections: [],
      gallery: [],
      entries: content.reading.flatMap((book): CaseStudyEntry[] => {
        const link = bookLink(book);
        if (!link) return [];
        return [
          {
            ...link,
            tag: 'Book',
            title: book.title,
            subtitle: book.author,
            summary: book.note || undefined,
            points: book.lessons.slice(0, 2),
          },
        ];
      }),
    },
    {
      href: NOTES_HREF,
      transition: 'slide-over',
      eyebrow: 'Notes',
      title: collections.notes.title,
      intro: collections.notes.intro ?? '',
      sections: [],
      gallery: [],
      entries: content.notes.map((note) => ({
        tag: 'Note',
        title: note.title,
        href: noteHref(note.slug),
        summary: note.body[0],
      })),
    },
    {
      href: INSPIRATION_HREF,
      transition: 'slide-over',
      eyebrow: 'Inspiration',
      title: collections.inspiration.title,
      intro: collections.inspiration.intro ?? '',
      sections: content.inspiration.map((group) => ({
        type: 'links',
        heading: group.heading,
        items: group.items,
      })),
      gallery: [],
    },
  ];
  return [
    ...projects,
    ...sideProjects,
    ...highlights,
    ...books,
    ...notes,
    // An empty list has no page (it 404s) rather than a heading alone.
    ...lists.filter((list) => list.entries?.length || list.sections.length),
  ];
}

/** Every case study on the site. */
export const getCaseStudies = cache(async () =>
  toCaseStudies(await getPortfolioContent())
);

/** The case study at `href`, if there is one. */
export async function getCaseStudy(href: string) {
  return (await getCaseStudies()).find((study) => study.href === href);
}
