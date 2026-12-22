'use client';

import { createContext, use, useState } from 'react';
import type { ReactNode } from 'react';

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
  /** Questions on offer that haven't been asked yet. */
  suggestions: readonly string[];
  /** Answers a question and adds it to the log. Blank ones are ignored. */
  ask(question: string): void;
}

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
 * streams into the log. The model ends each answer with a next question,
 * which leads the suggestions. If the route fails, the answer is the
 * fallback line.
 *
 * @see app/api/ask/route.ts
 */
function useAskConversation(content: FaqContent): Conversation {
  const [log, setLog] = useState<readonly Answered[]>([]);
  const [next, setNext] = useState<string>();
  const asked = new Set(log.map(({ question }) => question.toLowerCase()));
  const offered = [next, ...content.entries.map(({ question }) => question)];

  function update(id: number, change: Partial<Answered>) {
    setLog((previous) =>
      previous.map((item) => (item.id === id ? { ...item, ...change } : item))
    );
  }

  async function stream(id: number, question: string) {
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: history(log) }),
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
      let text = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += value;
        update(id, { answer: splitNext(text).answer });
      }
      const { answer, next: suggested } = splitNext(text);
      if (!answer) throw new Error('Empty answer');
      update(id, { answer, pending: false });
      setNext(suggested);
    } catch {
      update(id, { answer: content.fallback, pending: false });
    }
  }

  return {
    log,
    suggestions: [
      ...new Set(
        offered.filter(
          (question): question is string =>
            !!question && !asked.has(question.toLowerCase())
        )
      ),
    ],
    ask(raw) {
      const question = raw.trim();
      if (!question) return;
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
