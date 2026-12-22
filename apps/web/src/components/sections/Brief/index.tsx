import { Section } from '@/components/layout/Section';
import { RichText } from '@/components/ui/RichText';
import type { BriefContent, PitchContent } from '@/types/content';

import { NOTE } from './brief';
import styles from './Brief.module.scss';
import { MondayBrief } from './MondayBrief';

interface BriefProps {
  content: BriefContent;
  /** The idea the brief builds, StevensNotes (from the fs_concept slice). */
  pitch: PitchContent;
}

/**
 * The Monday brief (design: #brief): an imagined note from Steven beside
 * the idea it asks for, StevensNotes, then that idea taken from first
 * questions to a live demo to a keep-or-drop call ({@link MondayBrief}),
 * with a note that it's a concept and its data invented.
 */
export function Brief({ content, pitch }: BriefProps) {
  if (!content.title) return null;
  return (
    <Section.Root id="brief" aria-labelledby="brief-title">
      <Section.Title id="brief-title" className="mb-11">
        {content.title}
      </Section.Title>
      {content.intro ? (
        <p className="prtfo-description -mt-7 mb-8 max-w-[56ch]">
          {content.intro}
        </p>
      ) : null}
      <div className={styles.top}>
        <div className={styles.note}>
          <b className="text-ui font-medium text-text-muted">{NOTE.label}</b>
          <ul className="mt-2 list-disc pl-4.5">
            {NOTE.bullets.map((bullet) => (
              <li key={bullet} className="py-0.5">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        {pitch.name ? (
          <div className="[&_a]:text-inherit [&_a]:underline-offset-4">
            <b className="mb-3.5 block text-[clamp(2.125rem,4.2vw,3.375rem)]/none font-extrabold tracking-[-0.02em]">
              {pitch.name}
            </b>
            <RichText paragraphs={pitch.intro} />
          </div>
        ) : null}
      </div>
      <MondayBrief />
      <p className="mt-5 text-caption text-text-muted">{content.footnote}</p>
    </Section.Root>
  );
}
