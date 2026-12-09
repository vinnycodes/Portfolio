import { cache } from 'react';

import { READING_HREF, workHref } from '@/lib/routes';
import type {
  CaseStudySection,
  CaseStudyTransition,
  PixelScene,
  PortfolioContent,
  ProjectImage,
  ProjectMeta,
  ReadingItem,
} from '@/types/content';

import { getPortfolioContent } from './portfolio';

/**
 * One case study, whatever it came from (project, side project or the
 * reading list), ready for components/case-study/CaseStudy.tsx.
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
    | { kind: 'initial' };
  sections: readonly CaseStudySection[];
  /** Screenshots after the sections. */
  gallery: readonly ProjectImage[];
  /** Books with notes; the reading list only. */
  books?: readonly ReadingItem[];
}

/** Used by cards that don't choose one (design: DEF). */
const DEFAULT_TRANSITION: CaseStudyTransition = 'circle';

/** Maps all portfolio content that has a case study to one shape. */
export function toCaseStudies(content: PortfolioContent): CaseStudyContent[] {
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
        media: image ? { kind: 'image', image } : { kind: 'initial' },
        sections: project.caseStudy,
        gallery: project.images,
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

  return [
    ...projects,
    ...sideProjects,
    {
      href: READING_HREF,
      transition: 'slide-over',
      eyebrow: 'Lessons',
      title: 'Current reads',
      intro:
        'What I am reading and the lessons I am taking from each. Replace these placeholders with your own notes.',
      sections: [],
      gallery: [],
      books: content.reading,
    },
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
