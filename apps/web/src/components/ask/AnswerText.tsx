/** `[label](url)`, as data/ask.ts writes links and the model keeps them. */
const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

/**
 * An answer's text with its links made real. A link to a PDF (the
 * CliftonStrengths and Seven Frequencies reports) becomes a download
 * button; any other link opens in a new tab. While the answer is still
 * on its way and has no text yet, it shows an ellipsis.
 *
 * Renders inline, for a `whitespace-pre-wrap` paragraph to wrap.
 *
 * @see data/ask.ts for how Prismic's rich text becomes this text.
 */
export function AnswerText({
  text,
  pending,
}: {
  text: string;
  pending?: boolean;
}) {
  if (pending && !text) return <span aria-label="Writing an answer">…</span>;

  const parts = [];
  let at = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    parts.push(text.slice(at, match.index));
    parts.push(
      href.toLowerCase().endsWith('.pdf') ? (
        <a
          key={match.index}
          href={href}
          download
          target="_blank"
          rel="noreferrer"
          className="my-1 inline-block rounded-media bg-violet-strong px-3 py-1.5 text-white"
        >
          {label}
        </a>
      ) : (
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          {label}
        </a>
      )
    );
    at = match.index + whole.length;
  }
  parts.push(text.slice(at));
  return <>{parts}</>;
}
