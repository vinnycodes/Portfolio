import * as prismic from '@prismicio/client';
import type { RichTextField } from '@prismicio/client';

/**
 * Rich text as plain text the model and the chat can both read: one
 * paragraph per block, `- ` before list items, links written as
 * `[label](url)` and images as `![alt](url)`. Bold and italics are dropped.
 *
 * @see components/ask/AnswerText.tsx, which turns the links back into
 * links (and PDFs into download buttons).
 */
export function toAnswerText(field: RichTextField): string {
  return field
    .map((block) => {
      if (block.type === 'image') {
        const alt = (block.alt ?? '').replace(/[[\]]/g, '');
        return block.url ? `![${alt}](${block.url})` : '';
      }
      if (!('text' in block)) return '';
      let text = '';
      let at = 0;
      const links = block.spans
        .filter((span) => span.type === 'hyperlink')
        .sort((a, b) => a.start - b.start);
      for (const span of links) {
        const url = prismic.asLink(span.data);
        if (!url || span.start < at) continue;
        text += block.text.slice(at, span.start);
        text += `[${block.text.slice(span.start, span.end)}](${url})`;
        at = span.end;
      }
      text += block.text.slice(at);
      return block.type === 'list-item' || block.type === 'o-list-item'
        ? `- ${text}`
        : text;
    })
    .filter(Boolean)
    .join('\n');
}
