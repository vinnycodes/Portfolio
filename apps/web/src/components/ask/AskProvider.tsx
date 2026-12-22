'use client';

import { createContext, use, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { SHOW_STEVENS_NOTES, showStevensNotes } from '@/lib/show-stevens-notes';
import type { FaqContent } from '@/types/content';

import { splitNext } from './split-next';

/** One question and its answer. */
export interface Answered {
  id: number;
  question: string;
  /** Grows as the answer streams in. */
  answer: string;
  /** Still being written. */
  pending?: boolean;
}

export interface Conversation {
  /** Oldest first. */
  log: readonly Answered[];
  /**
   * Questions on offer that haven't been asked yet: the model's follow-ups
   * to the last answer first, then the starters from Prismic.
   */
  suggestions: readonly string[];
  /** An answer is still being written. */
  busy: boolean;
  /**
   * Answers a question and adds it to the log. Blank ones, and any asked
   * while an answer is still being written, are ignored.
   */
  ask(question: string): void;
  /** Stops the answer being written, keeping what's there so far. */
  stop(): void;
}

/** Most questions offered at once, once the conversation has started. */
const MAX_SUGGESTIONS = 4;

/** Shown when an answer is stopped before any of it arrived. */
const STOPPED = 'Stopped.';

/** Earlier answered turns, for follow-up questions to make sense. */
function history(log: readonly Answered[]) {
  return log
    .filter(({ pending }) => !pending)
    .map(({ question, answer }) => ({ question, answer }));
}

const AskContext = createContext<Conversation | null>(null);

/**
 * Keeps a conversation. A suggested question (from Prismic) gets its
 * approved answer at once; anything else goes to `/api/ask`, whose answer
 * streams into the log. The model ends each answer with up to three
 * follow-ups drawn from what was just asked, which lead the suggestions,
 * so they move with the conversation. If the route fails, the answer is
 * the fallback line. When StevensNotes comes up, "Show me StevensNotes"
 * leads the suggestions; it goes to the Monday brief's Ship step instead
 * of asking ({@link showStevensNotes}).
 *
 * @see app/api/ask/route.ts
 */
function useAskConversation(content: FaqContent): Conversation {
  const [log, setLog] = useState<readonly Answered[]>([]);
  const [followUps, setFollowUps] = useState<readonly string[]>([]);
  const controller = useRef<AbortController>(null);
  const asked = new Set(log.map(({ question }) => question.toLowerCase()));
  const starters = content.entries.map(({ question }) => question);
  // Once StevensNotes comes up, offer to show it before anything else.
  const latest = log.findLast(({ pending }) => !pending);
  const show = /stevens ?notes/i.test(
    `${latest?.question ?? ''} ${latest?.answer ?? ''}`
  )
    ? [SHOW_STEVENS_NOTES]
    : [];
  const suggestions = [
    ...new Set(
      [...show, ...followUps, ...starters].filter(
        (question) => !asked.has(question.toLowerCase())
      )
    ),
  ];
  const busy = log.some(({ pending }) => pending);

  function update(id: number, change: Partial<Answered>) {
    setLog((previous) =>
      previous.map((item) => (item.id === id ? { ...item, ...change } : item))
    );
  }

  async function stream(id: number, question: string) {
    const abort = new AbortController();
    controller.current = abort;
    let text = '';
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: history(log) }),
        signal: abort.signal,
      });
      if (response.status === 429) {
        // Too many questions: the route says when to try again.
        const { message } = (await response.json()) as { message: string };
        update(id, { answer: message, pending: false });
        return;
      }
      if (!response.ok || !response.body) throw new Error(response.statusText);

      const reader = response.body
        .pipeThrough(new TextDecoderStream())
        .getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += value;
        update(id, { answer: splitNext(text).answer });
      }
      const { answer, next: suggested } = splitNext(text);
      if (!answer) throw new Error('Empty answer');
      update(id, { answer, pending: false });
      setFollowUps(suggested);
    } catch {
      const kept = splitNext(text).answer;
      update(id, {
        answer: abort.signal.aborted ? kept || STOPPED : content.fallback,
        pending: false,
      });
    } finally {
      if (controller.current === abort) controller.current = null;
    }
  }

  return {
    log,
    suggestions: log.length
      ? suggestions.slice(0, MAX_SUGGESTIONS)
      : suggestions,
    busy,
    ask(raw) {
      const question = raw.trim();
      if (!question || busy) return;
      if (question === SHOW_STEVENS_NOTES) return showStevensNotes();
      const id = log.length;
      const match = content.entries.find(
        (entry) => entry.question.toLowerCase() === question.toLowerCase()
      );
      setLog((previous) => [
        ...previous,
        match
          ? { id, question, answer: match.answer }
          : { id, question, answer: '', pending: true },
      ]);
      if (!match) void stream(id, question);
    },
    stop() {
      controller.current?.abort();
    },
  };
}

/**
 * Shares one conversation between the chat window and the footer FAQ, so
 * anything asked in one is there in the other.
 */
export function AskProvider({
  content,
  children,
}: {
  content: FaqContent;
  children: ReactNode;
}) {
  return (
    <AskContext value={useAskConversation(content)}>{children}</AskContext>
  );
}

/** The shared conversation, or its own outside an {@link AskProvider}. */
export function useConversation(content: FaqContent): Conversation {
  const own = useAskConversation(content);
  return use(AskContext) ?? own;
}
