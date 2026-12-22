import { Section } from '@/components/layout/Section';
import type {
  HighlightContent,
  ProjectContent,
  SectionCopy,
} from '@/types/content';

import { ProjectRow } from './ProjectRow';

interface WorkProps {
  copy: SectionCopy;
  projects: readonly ProjectContent[];
  /** Pieces of a project, shown in its row; matched by `parent`. */
  highlights?: readonly HighlightContent[];
}

/**
 * Selected projects (design: #work): section heading and intro, then one
 * row per project, with any highlights in their project's row.
 */
export function Work({ copy, projects, highlights = [] }: WorkProps) {
  return (
    <Section.Root
      id="work"
      aria-labelledby="work-title"
      wrapClassName="border-t border-border pt-11 pb-2"
    >
      <Section.Title id="work-title" className="mb-2" data-particles-perch>
        {copy.title}
      </Section.Title>
      {copy.intro ? (
        <p className="prtfo-description mb-3.5 max-w-[56ch]">{copy.intro}</p>
      ) : null}
      {projects.map((project) => (
        <ProjectRow
          key={project.slug}
          project={project}
          highlights={highlights.filter((h) => h.parent === project.slug)}
        />
      ))}
    </Section.Root>
  );
}
