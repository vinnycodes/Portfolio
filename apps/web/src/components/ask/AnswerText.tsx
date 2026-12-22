'use client';

import { useLayoutEffect, useRef } from 'react';

import { SparkIcon } from '@/components/ui/Icon';

import styles from './motion.module.scss';

/** `[label](url)`, as data/ask.ts writes links and the model keeps them. */
const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
/** A link from its first character to its end. */
const WHOLE_LINK = /^\[[^\]]+\]\(https?:\/\/[^\s)]+\)/;

/** Milliseconds between words, however unevenly they arrive (design). */
const PACE = 26;
/** Head start for the thinking line to lift away before the first word. */
const LEAD = 140;

const DOWNLOAD =
  'my-1 inline-block rounded-media bg-violet-strong px-3 py-1.5 text-white';
const LINK_CLASS = 'underline underline-offset-2';

/**
 * The part of a streaming answer that's safe to show: not a word still
 * being written, and not a link whose `(url)` hasn't arrived.
 */
function settled(text: string) {
  const open = text.lastIndexOf('[');
  const cut =
    open !== -1 && !WHOLE_LINK.test(text.slice(open))
      ? text.slice(0, open)
      : text;
  return cut.replace(/\S+$/, '');
}

/** A word, or a whole link as one piece, faded in after `delay`. */
function piece(text: string, delay: number, href?: string) {
  const element = document.createElement(href ? 'a' : 'span');
  element.textContent = text;
  element.className = styles.word;
  element.style.animationDelay = `${Math.round(delay)}ms`;
  if (element instanceof HTMLAnchorElement && href) {
    // A PDF (the CliftonStrengths and Seven Frequencies reports) downloads.
    const pdf = href.toLowerCase().endsWith('.pdf');
    element.href = href;
    element.target = '_blank';
    element.rel = 'noreferrer';
    if (pdf) element.download = '';
    element.className += ` ${pdf ? DOWNLOAD : LINK_CLASS}`;
  }
  return element;
}

/**
 * An answer, written in as it arrives (design: the chat's `writer`).
 * Words fade up one after another at an even pace, however unevenly the
 * stream delivers them. Until the first word, a turning sparkle and
 * "Thinking" stand in, and lift away as the words come in under them.
 *
 * Links are made real: a link to a PDF becomes a download button, any
 * other opens in a new tab.
 *
 * The words are added to the page directly rather than rendered, so each
 * keeps the moment it first appeared and none fades in twice.
 *
 * @param animate - Off for answers that were already there when this
 *   view opened, so they don't play again.
 * @see data/ask.ts for how Prismic's rich text becomes this text.
 */
export function AnswerText({
  text,
  pending,
  animate = true,
}: {
  text: string;
  pending?: boolean;
  animate?: boolean;
}) {
  const wordsRef = useRef<HTMLSpanElement>(null);
  const thinkingRef = useRef<HTMLSpanElement>(null);
  const written = useRef({ text: '', at: 0 });

  useLayoutEffect(() => {
    const words = wordsRef.current;
    if (!words) return;
    const shown = pending ? settled(text) : text;
    const state = written.current;
    if (!shown.startsWith(state.text)) {
      // Replaced, not added to (stopped, or failed): start again.
      words.textContent = '';
      state.text = '';
    }
    const added = shown.slice(state.text.length);
    if (!added) return;

    const now = performance.now();
    if (!state.text) {
      const thinking = thinkingRef.current;
      thinking?.setAttribute('data-out', '');
      state.at = now + (thinking ? LEAD : 0);
    }
    state.at = Math.max(state.at, now);
    state.text = shown;

    /** When the next word starts; long past when not animating. */
    function delay() {
      if (!animate) return -1000;
      const wait = state.at - now;
      state.at += PACE;
      return wait;
    }

    function write(part: string) {
      for (const token of part.match(/\s+|\S+/g) ?? []) {
        words?.append(
          /^\s/.test(token)
            ? document.createTextNode(token)
            : piece(token, delay())
        );
      }
    }

    let at = 0;
    for (const link of added.matchAll(LINK)) {
      write(added.slice(at, link.index));
      words.append(piece(link[1], delay(), link[2]));
      at = link.index + link[0].length;
    }
    write(added.slice(at));
  }, [text, pending, animate]);

  return (
    <span className={styles.answer}>
      {pending ? (
        <span ref={thinkingRef} className={styles.thinking}>
          <SparkIcon aria-hidden="true" />
          Thinking
        </span>
      ) : null}
      <span ref={wordsRef} />
    </span>
  );
}
