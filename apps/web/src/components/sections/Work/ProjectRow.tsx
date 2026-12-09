import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { buttonClasses } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { workHref } from '@/lib/routes';
import type { ProjectContent } from '@/types/content';

import { ProjectShot } from './ProjectShot';
import styles from './Work.module.scss';

/** Panels per project, as in the design; missing images show placeholders. */
const SHOTS = 3;

/**
 * One project (design: .wp): sticky details on the left (title, tagline,
 * summary, meta list) and a screenshot grid on the right whose first panel
 * spans both columns. "View case study" opens the overlay (see
 * {@link CaseStudyLink}). Stacks below the layout breakpoint.
 */
export function ProjectRow({ project }: { project: ProjectContent }) {
  const shots = Array.from({ length: SHOTS }, (_, i) => project.images[i]);

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      data-study-card
      className={cn(
        'grid grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-7 border-t border-border py-5.5 first-of-type:border-t-0 first-of-type:pt-1.5 max-layout:grid-cols-1',
        styles.row
      )}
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

      <div className="grid grid-cols-2 gap-3">
        {shots.map((image, i) => (
          <ProjectShot key={i} image={image} wide={i === 0} />
        ))}
      </div>
    </article>
  );
}
