import { Section } from '@/components/layout/Section';
import { cn } from '@/lib/cn';
import type { WhyContent } from '@/types/content';

import styles from './Why.module.scss';

/**
 * Each era card's color and tilt, in order (design: .era li). The fifth
 * takes the page's own colors so it flips with the theme.
 */
const cards = [
  'bg-fs-orange text-ink -rotate-[1.5deg]',
  'bg-[#ff6f9f] text-ink rotate-[1.2deg]',
  'bg-fs-violet text-white -rotate-[0.8deg]',
  'bg-[#5fdcf2] text-ink rotate-[1deg]',
  'bg-text text-canvas rotate-[1.8deg]',
];

/**
 * Splits plain text from Prismic into paragraphs at blank lines. Single
 * line breaks stay inside a paragraph (shown by `whitespace-pre-line`).
 */
function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/**
 * Why FlightStory (design: #why): a large quote over a row of tilted era
 * cards that straighten on hover.
 *
 * Deliberate deviation: the design's scroll lag on the cards is left out
 * for now; they sit still.
 */
export function Why({ content }: { content: WhyContent }) {
  if (!content.title) return null;
  return (
    <Section.Root id="why" aria-labelledby="why-title">
      <Section.Title id="why-title" className="mb-11">
        {content.title}
      </Section.Title>
      <div
        className={cn(
          'font-display text-[clamp(1.5rem,3.2vw,2.625rem)]/[1.12] tracking-[-0.01em] text-pretty',
          styles.quote
        )}
      >
        {paragraphs(content.quote).map((paragraph) => (
          <p key={paragraph} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
      <ol className={styles.eras}>
        {content.eras.map((era, i) => (
          <li
            key={era.label}
            className={cn(styles.era, cards[i % cards.length])}
          >
            <b className="mb-auto text-[clamp(2.125rem,3.6vw,2.875rem)]/none font-extrabold tracking-[-0.02em]">
              {era.label}
            </b>
            <h3 className="mt-7 mb-2 font-display text-[1.625rem]/[1.1] text-inherit">
              {era.name}
            </h3>
            <p className="text-base/[1.45] whitespace-pre-line">{era.text}</p>
          </li>
        ))}
      </ol>
    </Section.Root>
  );
}
