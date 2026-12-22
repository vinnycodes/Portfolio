import { Section } from '@/components/layout/Section';
import { RichText } from '@/components/ui/RichText';
import type { FlightStorySections } from '@/types/content';

import styles from './Culture.module.scss';
import { PaperWall } from './PaperWall';

/** Each wall's paper, in order (design: .cq article --w). */
const papers = ['bg-[#438f7a]', 'bg-[#f51a38]', 'bg-[#2d55ff]'];

/**
 * Culture questions (design: #culture): three questions, each answer
 * behind a paper wall that tears open on click.
 */
export function Culture({
  content,
}: {
  content: FlightStorySections['culture'];
}) {
  if (!content.title) return null;
  return (
    <Section.Root id="culture" aria-labelledby="culture-title">
      <Section.Title id="culture-title" className="mb-11">
        {content.title}
      </Section.Title>
      {content.intro ? (
        <p className="prtfo-description -mt-7 mb-8 max-w-[56ch]">
          {content.intro}
        </p>
      ) : null}
      <div className="grid grid-cols-3 gap-7 max-layout:grid-cols-1">
        {content.questions.map((row, i) => (
          <article key={row.question} className="flex flex-col">
            <h3 className="mb-4.5 flex-1 font-display text-[1.8125rem]/[1.12]">
              {row.question}
            </h3>
            <div className={styles.wall}>
              <div className="h-full overflow-auto p-5">
                <RichText
                  paragraphs={row.answer}
                  className="mb-3.5 text-body/[1.5]"
                />
              </div>
              <PaperWall className={papers[i % papers.length]} />
            </div>
          </article>
        ))}
      </div>
    </Section.Root>
  );
}
