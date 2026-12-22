import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { buttonClasses } from '@/components/ui/Button';
import { workHref } from '@/lib/routes';
import type { HighlightContent, ProjectContent } from '@/types/content';

import { ProjectScene } from './FlightStoryScenes';
import { HighlightCard } from './HighlightCard';

import { ProjectShot } from './ProjectShot';
import styles from './Work.module.scss';

/** Panels per project, as in the design; missing images show placeholders. */
const SHOTS = 3;

/**
 * One project (design: .wp): sticky details on the left (title, tagline,
 * summary, meta list) and a screenshot grid on the right whose first panel
 * spans both columns. "View case study" opens the overlay (see
 * {@link CaseStudyLink}). Stacks below the layout breakpoint.
 *
 * A project with highlights shows their cards in place of the screenshots
 * (design: FlightStory's Meltwater row, .cg); one with scenes shows those.
 */
export function ProjectRow({
  project,
  highlights = [],
}: {
  project: ProjectContent;
  highlights?: readonly HighlightContent[];
}) {
  const shots = Array.from({ length: SHOTS }, (_, i) => project.images[i]);

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      data-study-card
      className={styles.row}
    >
      <div className="sticky top-21 self-start max-layout:static">
        <h3
          id={`${project.slug}-title`}
          className="mb-1 font-sans text-[1.625rem] font-bold leading-body tracking-normal"
          data-particles-avoid
          data-particles-perch
        >
          {project.title}
        </h3>
        <p className="mb-2 text-text-muted">{project.tagline}</p>
        <p className="mb-2">{project.summary}</p>
        <dl
          className="my-3 grid grid-cols-[4.375rem_1fr] gap-1 text-ui"
          data-particles-avoid
        >
          {project.meta.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {project.presentation === 'case-study' ? (
          <CaseStudyLink
            href={workHref(project.slug)}
            className={buttonClasses('pill')}
            data-particles-avoid
            data-particles-perch
          >
            View case study<span className="sr-only">: {project.title}</span>{' '}
            <span aria-hidden="true" className="font-symbol">
              ↗
            </span>
          </CaseStudyLink>
        ) : null}
      </div>

      {highlights.length ? (
        <div className="grid grid-cols-2 gap-3 max-compact:grid-cols-1">
          {highlights.map((highlight) => (
            <HighlightCard key={highlight.slug} highlight={highlight} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {shots.map((image, i) => (
            <ProjectShot
              key={i}
              image={image}
              art={
                project.scenes ? (
                  <ProjectScene set={project.scenes} index={i} />
                ) : undefined
              }
              wide={i === 0}
              study={
                project.presentation === 'case-study'
                  ? { href: workHref(project.slug), title: project.title }
                  : undefined
              }
            />
          ))}
        </div>
      )}
    </article>
  );
}
