import { Section } from '@/components/layout/Section';
import { RichText } from '@/components/ui/RichText';
import type { FlightStorySections } from '@/types/content';

import styles from './Role.module.scss';

/**
 * The role, line by line (design: #role): each line of the job posting
 * beside where it has been done, as ruled rows that nudge right on hover.
 */
export function Role({ content }: { content: FlightStorySections['role'] }) {
  if (!content.title) return null;
  return (
    <Section.Root id="role" aria-labelledby="role-title">
      <Section.Title id="role-title" className="mb-11">
        {content.title}
      </Section.Title>
      {content.intro ? (
        <p className="prtfo-description -mt-7 mb-8 max-w-[56ch]">
          {content.intro}
        </p>
      ) : null}
      <div className="border-t border-border">
        {content.rows.map((row) => (
          <div key={row.heading} className={styles.row}>
            <h3 className="font-display text-[1.6875rem]/[1.15]">
              {row.heading}
            </h3>
            <div className="max-w-[60ch] text-text-muted">
              <RichText paragraphs={row.text} />
            </div>
          </div>
        ))}
      </div>
    </Section.Root>
  );
}
