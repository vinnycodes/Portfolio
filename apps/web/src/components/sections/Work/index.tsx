import { Section } from '@/components/layout/Section';
import type { ProjectContent, SectionCopy } from '@/types/content';

import { ProjectRow } from './ProjectRow';

interface WorkProps {
  copy: SectionCopy;
  projects: readonly ProjectContent[];
}

/**
 * Selected projects (design: #work): section heading and intro, then one
 * row per project. Case-study buttons open nothing until card expansion
 * (Phase 4).
 */
export function Work({ copy, projects }: WorkProps) {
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
        <ProjectRow key={project.slug} project={project} />
      ))}
    </Section.Root>
  );
}
