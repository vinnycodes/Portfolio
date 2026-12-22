import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { RichParagraph, RichSpan } from '@/types/content';

/** Marks copy still to be written in Prismic, e.g. "TODO: Add dates". */
const TODO = 'TODO:';

/** The design's placeholder box (design: .todo). */
const todoBox =
  'rounded-md border border-dashed border-fs-orange bg-amber/12 px-1.75 text-text';

/** A run of text with its spans applied, as links, bold or italic. */
function Spans({
  text,
  spans,
  offset,
}: {
  text: string;
  spans: readonly RichSpan[];
  offset: number;
}) {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const span of spans) {
    const start = span.start - offset;
    const end = span.end - offset;
    if (end <= at || start >= text.length) continue;
    const from = Math.max(start, at);
    if (from > at) parts.push(text.slice(at, from));
    const inner = text.slice(from, Math.min(end, text.length));
    parts.push(
      span.type === 'link' ? (
        <a
          key={from}
          href={span.href}
          className="text-text underline-offset-4"
          {...(span.href?.startsWith('http')
            ? { target: '_blank', rel: 'noopener' }
            : {})}
        >
          {inner}
        </a>
      ) : span.type === 'strong' ? (
        <strong key={from}>{inner}</strong>
      ) : (
        <em key={from}>{inner}</em>
      )
    );
    at = Math.min(end, text.length);
  }
  if (at < text.length) parts.push(text.slice(at));
  return <>{parts}</>;
}

/** One paragraph's content, with any "TODO:" tail shown as a placeholder. */
export function RichLine({ paragraph }: { paragraph: RichParagraph }) {
  const { text, spans } = paragraph;
  const todo = text.indexOf(TODO);
  if (todo === -1) return <Spans text={text} spans={spans} offset={0} />;
  const before = text.slice(0, todo);
  const after = text.slice(todo + TODO.length).trim();
  return (
    <>
      <Spans text={before} spans={spans} offset={0} />
      <span className={cn(todoBox, 'box-decoration-clone')}>{after}</span>
    </>
  );
}

interface RichTextProps {
  paragraphs: readonly RichParagraph[];
  /** Classes for each paragraph. */
  className?: string;
}

/**
 * Rich text from Prismic as paragraphs, keeping bold, italic and links.
 * Copy marked "TODO:" shows in the design's dashed placeholder box so
 * gaps are visible until they are written.
 *
 * @see {@link ../../../data/flightstory.ts} for how Prismic's rich text becomes {@link RichParagraph}.
 */
export function RichText({ paragraphs, className }: RichTextProps) {
  return (
    <>
      {paragraphs.map((paragraph, i) => (
        <p key={i} className={className}>
          <RichLine paragraph={paragraph} />
        </p>
      ))}
    </>
  );
}
