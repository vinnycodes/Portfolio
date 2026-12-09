'use client';

import { useState } from 'react';

import { cn } from '@/lib/cn';

import styles from './WordSwap.module.scss';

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
      className={cn('italic', styles.word)}
      aria-live="polite"
      onClick={() => setIndex((index + 1) % words.length)}
    >
      {words[index]}
    </button>
  );
}
