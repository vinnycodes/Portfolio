'use client';

import { useLayoutEffect, useRef } from 'react';

import { SparkIcon } from '@/components/ui/Icon';

import styles from './motion.module.scss';

/**
 * `[label](url)` or an image's `![alt](url)`, as data/answer-text.ts
 * writes them and the model keeps them.
 */
const LINK = /(!?)\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g;
/** A link from its first character to its end. */
const WHOLE_LINK = /^\[[^\]]*\]\(https?:\/\/[^\s)]+\)/;
/**
 * Where an answer's images may come from: Vinny's Prismic library only,
 * so the model can't show a picture from anywhere else.
 */
const IMAGE_HOST = 'https://images.prismic.io/u9hlwc49/';
/** Image width asked of Prismic: the chat's width at 2x. */
const IMAGE_WIDTH = 900;

/** Milliseconds between words, however unevenly they arrive (design). */
const PACE = 26;
/** Head start for the thinking line to lift away before the first word. */
const LEAD = 140;

const LINK_CLASS = 'underline underline-offset-2';
const SVG = 'http://www.w3.org/2000/svg';

/** A download arrow into a tray, drawn like the other icons. */
function downloadIcon() {
  const svg = document.createElementNS(SVG, 'svg');
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', 'M12 4v11M7 10l5 5 5-5M5 20h14');
  Object.entries({
    viewBox: '0 0 24 24',
    width: '18',
    height: '18',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.8',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  }).forEach(([name, value]) => svg.setAttribute(name, value));
  svg.append(path);
  return svg;
}

/**
 * The part of a streaming answer that's safe to show: not a word still
 * being written, and not a link whose `(url)` hasn't arrived.
 */
function settled(text: string) {
  // The word first: a finished link with a full stop after it is one
  // "word", and dropping it would leave the link's start behind.
  const words = text.replace(/\S+$/, '');
  const open = words.lastIndexOf('[');
  if (open === -1 || WHOLE_LINK.test(words.slice(open))) return words;
  // An image's `!` goes with it.
  return words.slice(0, words[open - 1] === '!' ? open - 1 : open);
}

/**
 * An image from an answer, on its own line, faded in like the words.
 * Null for one from outside Vinny's Prismic library.
 */
function picture(alt: string, src: string, delay: number) {
  if (!src.startsWith(IMAGE_HOST)) return null;
  const url = new URL(src);
  url.searchParams.set('w', String(IMAGE_WIDTH));
  const image = document.createElement('img');
  image.src = url.href;
  image.alt = alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.className = `${styles.word} ${styles.picture}`;
  image.style.animationDelay = `${Math.round(delay)}ms`;
  return image;
}

/** A word, or a whole link as one piece, faded in after `delay`. */
function piece(text: string, delay: number, href?: string) {
  const element = document.createElement(href ? 'a' : 'span');
  element.className = styles.word;
  element.style.animationDelay = `${Math.round(delay)}ms`;
  if (!(element instanceof HTMLAnchorElement) || !href) {
    element.textContent = text;
    return element;
  }
  element.href = href;
  element.target = '_blank';
  element.rel = 'noreferrer';
  if (!isDownload(href)) {
    element.textContent = text;
    element.className += ` ${LINK_CLASS}`;
    return element;
  }
  // A report (CliftonStrengths, Seven Frequencies): a file to save, on a
  // line of its own, with what it is under the name.
  element.download = '';
  element.className += ` ${styles.download}`;
  const name = document.createElement('span');
  name.textContent = text;
  const kind = document.createElement('small');
  kind.textContent = 'PDF';
  element.replaceChildren(downloadIcon(), name, kind);
  return element;
}

function isDownload(href: string) {
  return href.toLowerCase().endsWith('.pdf');
}

/**
 * An answer, written in as it arrives (design: the chat's `writer`).
 * Words fade up one after another at an even pace, however unevenly the
 * stream delivers them. Until the first word, a turning sparkle and
 * "Thinking" stand in, and lift away as the words come in under them.
 *
 * Links are made real: a link to a PDF (a report) becomes a file to
 * download on its own line, any other opens in a new tab. Images from
 * Vinny's Prismic library show on their own line; others are left out.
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
    for (const [whole, bang, label, href] of added.matchAll(LINK)) {
      const index = added.indexOf(whole, at);
      const before = added.slice(at, index);
      at = index + whole.length;
      if (bang) {
        // On its own line already, so the line breaks around it go.
        write(before.replace(/\n$/, ''));
        const image = picture(label, href, delay());
        if (image) words.append(image);
        if (added[at] === '\n') at += 1;
        continue;
      }
      write(before);
      words.append(piece(label, delay(), href));
      // A download sits on its own line; a full stop after it would too.
      if (isDownload(href) && /^[.,;:]/.test(added.slice(at))) at += 1;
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
