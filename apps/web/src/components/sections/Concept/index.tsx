import { Section } from '@/components/layout/Section';
import { RichText } from '@/components/ui/RichText';
import type { ConceptContent, SideProjectContent } from '@/types/content';

import { SideProjectCard } from '../Play/SideProjectCard';
import styles from './Concept.module.scss';
import { StevensNotes } from './StevensNotes';

interface ConceptProps {
  content: ConceptContent;
  sideProjects: readonly SideProjectContent[];
}

/**
 * What we could build next (design: #play): the StevensNotes idea, a
 * working demo of it in a mock browser window, the plan for a first
 * version, then the side projects already under way.
 */
export function Concept({ content, sideProjects }: ConceptProps) {
  if (!content.title) return null;
  return (
    <Section.Root id="play" aria-labelledby="play-title">
      <Section.Title id="play-title" className="mb-11">
        {content.title}
      </Section.Title>
      <div className="mb-7 max-w-[64ch] [&_a]:text-text [&_a]:underline-offset-4">
        <b className="mb-3.5 block text-[clamp(2.125rem,4.2vw,3.375rem)]/none font-extrabold tracking-[-0.02em]">
          {content.name}
        </b>
        <RichText paragraphs={content.intro} />
      </div>
      <div className={styles.window}>
        <div className={styles.chrome}>
          <i />
          <i />
          <i />
          <span className="ml-2 text-caption text-text-muted">
            {content.name}, concept demo
          </span>
        </div>
        <StevensNotes />
      </div>
      <p className="mt-5 text-caption text-text-muted">{content.disclaimer}</p>
      <dl className={styles.plan}>
        {content.plan.map((row) => (
          <div key={row.label} className="text-base/[1.45]">
            <dt className="mb-1.25 text-text-muted">{row.label}</dt>
            <dd>
              <RichText paragraphs={row.text} />
            </dd>
          </div>
        ))}
      </dl>
      {sideProjects.length ? (
        <>
          <h3
            id="lab"
            className="mt-18 mb-5.5 font-display text-heading-sm/[1.15]"
          >
            {content.sideProjectsTitle}
          </h3>
          <div className="grid grid-cols-2 gap-3.5 max-layout:grid-cols-1">
            {sideProjects.map((project) => (
              <SideProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </>
      ) : null}
    </Section.Root>
  );
}
