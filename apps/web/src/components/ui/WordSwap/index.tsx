'use client';

import { useState } from 'react';

/**
 * Italic word in a heading (hero, footer) that cycles through `words` on
 * click.
 * The first word renders on the server, so the heading reads fully without
 * JavaScript; the change is announced politely.
 */
export function WordSwap({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  return (
    <button
      type="button"
      className="cursor-pointer italic underline decoration-text-muted decoration-dotted decoration-2 underline-offset-[0.14em] transition-[text-decoration-color] duration-200 hover:decoration-text"
      aria-live="polite"
      onClick={() => setIndex((index + 1) % words.length)}
    >
      {words[index]}
    </button>
  );
}
