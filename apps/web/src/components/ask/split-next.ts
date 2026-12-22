/** Where the model's follow-up questions start; see app/api/ask. */
const NEXT = 'next questions:';

/** The older single-question marker, in case the model still writes it. */
const MARKER = /next questions?:/gi;

/**
 * Splits streamed text into the answer and the follow-up questions the
 * model ended on (`Next questions: A? | B? | C?`). Mid-stream, a last line
 * that could still become the marker is held back, so it never flashes up
 * as part of the answer.
 */
export function splitNext(text: string): {
  answer: string;
  next: string[];
} {
  const at = [...text.matchAll(MARKER)].at(-1);
  if (at?.index !== undefined) {
    const next = text
      .slice(at.index + at[0].length)
      .split('|')
      .map((question) => question.trim())
      .filter(Boolean);
    return { answer: text.slice(0, at.index).trim(), next };
  }
  const lastLine = text.slice(text.lastIndexOf('\n') + 1).toLowerCase();
  const partial = lastLine.trim() && NEXT.startsWith(lastLine.trim());
  return {
    answer: (partial
      ? text.slice(0, text.length - lastLine.length)
      : text
    ).trim(),
    next: [],
  };
}
