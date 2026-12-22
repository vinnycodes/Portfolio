/** Where the model's suggested next question starts; see app/api/ask. */
const NEXT = 'next question:';

/**
 * Splits streamed text into the answer and the next question the model
 * ended on. Mid-stream, a last line that could still become the marker is
 * held back, so it never flashes up as part of the answer.
 */
export function splitNext(text: string): { answer: string; next?: string } {
  const at = text.toLowerCase().lastIndexOf(NEXT);
  if (at !== -1) {
    const next = text.slice(at + NEXT.length).trim();
    return { answer: text.slice(0, at).trim(), next: next || undefined };
  }
  const lastLine = text.slice(text.lastIndexOf('\n') + 1).toLowerCase();
  const partial = lastLine.trim() && NEXT.startsWith(lastLine.trim());
  return {
    answer: (partial
      ? text.slice(0, text.length - lastLine.length)
      : text
    ).trim(),
  };
}
