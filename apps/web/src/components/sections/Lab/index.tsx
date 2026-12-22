import { Section } from '@/components/layout/Section';
import type { LabContent, SideProjectContent } from '@/types/content';

import { SideProjectCard } from '../Play/SideProjectCard';

interface LabProps {
  content: LabContent;
  sideProjects: readonly SideProjectContent[];
}

/**
 * The lab (design: #play): a line on what I build on nights and weekends,
 * then the side projects under way. The StevensNotes idea that used to
 * open this section now lives in the Monday brief ({@link Brief}).
 */
export function Lab({ content, sideProjects }: LabProps) {
  if (!content.title) return null;
  return (
    <Section.Root id="play" aria-labelledby="play-title">
      <Section.Title id="play-title" className="mb-11">
        {content.title}
      </Section.Title>
      {content.intro ? (
        <p className="prtfo-description -mt-7 mb-8 max-w-[56ch]">
          {content.intro}
        </p>
      ) : null}
      {sideProjects.length ? (
        <div className="grid grid-cols-2 gap-3.5 max-layout:grid-cols-1">
          {sideProjects.map((project) => (
            <SideProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : null}
    </Section.Root>
  );
}
