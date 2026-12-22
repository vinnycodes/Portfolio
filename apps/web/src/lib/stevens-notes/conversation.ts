import { useSyncExternalStore } from 'react';

import {
  type Answer,
  readAnswer,
  SAVED,
  type SourceNote,
  type Spot,
  spotOf,
} from './answer';
import type { Saved } from './record';

/**
 * The StevensNotes conversation, shared by every StevensNotes on the page:
 * the one in the Monday brief and the one the expand button opens over it.
 * Asking in either shows in both, and an answer keeps streaming in here
 * whichever is on screen.
 *
 * Kept for the browser tab (sessionStorage), so a refresh or opening
 * /stevensnotes keeps the thread. The server keeps only each answer's
 * topic and a count (lib/stevens-notes/record.ts).
 *
 * Each screen does its own motion (the dial, the question's flight) from
 * the turns' phases.
 *
 * @see components/sections/Brief/StevensNotes.tsx
 * @see app/api/stevens-notes/route.ts
 */

/**
 * Where a turn is: searching (the dial spins), settling (it eases to the
 * topic), writing (the answer streams in), then done.
 */
export type Phase = 'searching' | 'settling' | 'writing' | 'done';

export interface Turn {
  id: number;
  question: string;
  /** Where the dial rests for it: a topic, or -1 for none. */
  topic: number;
  phase: Phase;
  /** Set from writing on. */
  answer?: Answer;
  error?: string;
  /** Passages found, once searched. */
  found?: number;
  /** Seconds from asking to the whole answer, once done. */
  seconds?: number;
  /** What the server saved, once done; null if it couldn't. */
  saved?: Saved | null;
  /** A look further into the turn before (same question, read deeper). */
  further?: boolean;
}

export interface Conversation {
  turns: readonly Turn[];
  /** The visitor has typed or asked, so the demo shouldn't. */
  used: boolean;
}

/** Shortest spin while searching, then the dial's settle, in ms. */
const SEARCH_MS = 900;
const SETTLE_MS = 650;
/** Earlier turns sent with a question, so follow-ups make sense. */
const HISTORY = 3;
/** Turns kept for the tab. */
const KEEP = 20;
const STORAGE = 'stevens-notes';

export const FAILED =
  'StevensNotes can’t answer right now. Try again in a minute.';

const EMPTY: Conversation = { turns: [], used: false };

let state: Conversation = EMPTY;
let loaded = false;
let ids = 0;
const listeners = new Set<() => void>();

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The finished turns from earlier in this tab, once. */
function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE) ?? '[]');
    if (!Array.isArray(saved) || !saved.length) return;
    const turns = (saved as Turn[]).filter(
      (turn) => turn.phase === 'done' && typeof turn.question === 'string'
    );
    ids = Math.max(0, ...turns.map((turn) => turn.id));
    state = { turns, used: turns.length > 0 };
  } catch {
    // Unreadable or blocked storage: start empty.
  }
}

function save() {
  try {
    const done = state.turns.filter((turn) => turn.phase === 'done');
    sessionStorage.setItem(STORAGE, JSON.stringify(done.slice(-KEEP)));
  } catch {
    // Full or blocked storage: the thread still works for this page.
  }
}

function set(next: Conversation) {
  state = next;
  listeners.forEach((listener) => listener());
}

function update(id: number, patch: Partial<Turn>) {
  set({
    ...state,
    turns: state.turns.map((turn) =>
      turn.id === id ? { ...turn, ...patch } : turn
    ),
  });
  if (patch.phase === 'done') save();
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The conversation, kept up to date. Empty while rendering on the server. */
export function useConversation(): Conversation {
  return useSyncExternalStore(
    subscribe,
    () => (load(), state),
    () => EMPTY
  );
}

/** The visitor has typed or asked, so the demo leaves it alone. */
export function markUsed() {
  if (!state.used) set({ ...state, used: true });
}

/**
 * Whether the last answer told only part of the story, so it can be
 * looked into further (once: not a look further's own answer).
 */
export function canLookFurther(turn: Turn | undefined): boolean {
  return !!turn?.answer?.partial && !turn.further && turn.phase === 'done';
}

/**
 * Looks further into the last answer: the same question, read around the
 * passages it cited and more widely (app/api/stevens-notes/route.ts).
 */
export function lookFurther() {
  const last = state.turns.at(-1);
  if (!last || !canLookFurther(last)) return;
  const spots = last
    .answer!.notes.map((note) => spotOf(note.url))
    .filter((spot): spot is Spot => !!spot);
  void ask(last.question, last.topic, false, spots);
}

/** Whether a question is still being answered. */
export function isBusy() {
  const last = state.turns.at(-1);
  return !!last && last.phase !== 'done';
}

/** The route's last line: what it saved, or null. */
function readSaved(line: string): Saved | null {
  try {
    return (JSON.parse(line) as { saved: Saved | null }).saved;
  } catch {
    return null;
  }
}

/**
 * Counts an episode opened from an answer (nothing about which, or who).
 * A beacon, so it still goes out as the visitor leaves for YouTube.
 */
export function countOpened() {
  try {
    navigator.sendBeacon?.('/api/stevens-notes/opened');
  } catch {
    // Not counted; the link still opens.
  }
}

/** Reads the route's response: the sources line, then the answer. */
async function* answerStream(response: Response) {
  const reader = response
    .body!.pipeThrough(new TextDecoderStream())
    .getReader();
  try {
    let text = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += value;
      yield text;
    }
  } finally {
    reader.releaseLock();
  }
}

/**
 * Asks `question` as the next turn, unless one is still being answered.
 * `topic` is where the dial should rest; `auto` is the demo asking.
 */
export async function ask(
  question: string,
  topic: number,
  auto = false,
  further?: Spot[]
) {
  const asked = question.trim();
  if (!asked || isBusy()) return;
  const history = state.turns
    .filter((turn) => turn.phase === 'done' && turn.answer && !turn.error)
    .slice(-HISTORY)
    .map(({ question, answer, further }) => ({
      question: further ? `Look further into: ${question}` : question,
      answer: `${answer!.heading}\n${answer!.answer}`,
    }));
  const id = ++ids;
  set({
    used: state.used || !auto,
    turns: [
      ...state.turns,
      { id, question: asked, topic, phase: 'searching', further: !!further },
    ],
  });
  const started = performance.now();

  try {
    const response = await fetch('/api/stevens-notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: asked, history, further }),
    });
    if (!response.ok || !response.body) {
      const { message } = await response.json().catch(() => ({}));
      return update(id, { phase: 'done', error: message || FAILED });
    }
    let sources: SourceNote[] | undefined;
    let text = '';
    for await (const all of answerStream(response)) {
      const line = all.indexOf('\n');
      if (line < 0) continue;
      if (!sources) {
        sources = (JSON.parse(all.slice(0, line)) as { sources: SourceNote[] })
          .sources;
        // Let the dial spin a moment, then settle before the answer shows.
        await wait(Math.max(0, SEARCH_MS - (performance.now() - started)));
        update(id, { phase: 'settling', found: sources.length });
        await wait(reduced() ? 0 : SETTLE_MS);
      }
      text = all.slice(line + 1);
      if (text.trim() && !text.includes(SAVED)) {
        update(id, {
          phase: 'writing',
          answer: readAnswer(text, sources, false),
        });
      }
    }
    const cut = text.indexOf(SAVED);
    const saved = cut < 0 ? null : readSaved(text.slice(cut + SAVED.length));
    const answer = readAnswer(
      cut < 0 ? text : text.slice(0, cut),
      sources ?? [],
      true
    );
    const seconds = Math.round((performance.now() - started) / 100) / 10;
    update(
      id,
      answer.heading
        ? { phase: 'done', answer, seconds, saved }
        : { phase: 'done', answer: undefined, error: FAILED }
    );
  } catch {
    update(id, { phase: 'done', answer: undefined, error: FAILED });
  }
}
