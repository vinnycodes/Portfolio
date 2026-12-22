import { Section } from '@/components/layout/Section';
import type { BriefContent } from '@/types/content';

import { MondayBrief } from './MondayBrief';

/**
 * The Monday brief (design: #brief): what happens to four bullet points,
 * as a demo to step through, with a note that its data is invented.
 */
export function Brief({ content }: { content: BriefContent }) {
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
      <MondayBrief />
      <p className="mt-5 text-caption text-text-muted">{content.footnote}</p>
    </Section.Root>
  );
}
