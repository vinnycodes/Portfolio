'use client';

import { createContext, use, useState } from 'react';
import type { ReactNode } from 'react';

import type { FaqContent } from '@/types/content';

/** One question and its answer. */
export interface Answered {
  id: number;
  question: string;
  answer: string;
}

export interface Conversation {
  /** Oldest first. */
  log: readonly Answered[];
  /** Questions on offer that haven't been asked yet. */
  suggestions: readonly string[];
  /** Answers a question and adds it to the log. Blank ones are ignored. */
  ask(question: string): void;
}

const AskContext = createContext<Conversation | null>(null);

/**
 * Keeps a conversation. Answers come from typed content; a question that
 * matches no entry gets the fallback reply. To answer some other way
 * (e.g. from a model), change it here.
 */
function useLocalConversation(content: FaqContent): Conversation {
  const [log, setLog] = useState<readonly Answered[]>([]);
  const asked = new Set(log.map(({ question }) => question.toLowerCase()));
  return {
    log,
    suggestions: content.entries
      .map(({ question }) => question)
      .filter((question) => !asked.has(question.toLowerCase())),
    ask(raw) {
      const question = raw.trim();
      if (!question) return;
      const match = content.entries.find(
        (entry) => entry.question.toLowerCase() === question.toLowerCase()
      );
      setLog((previous) => [
        ...previous,
        {
          id: previous.length,
          question,
          answer: match?.answer ?? content.fallback,
        },
      ]);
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
    <AskContext value={useLocalConversation(content)}>{children}</AskContext>
  );
}

/** The shared conversation, or its own outside an {@link AskProvider}. */
export function useConversation(content: FaqContent): Conversation {
  const own = useLocalConversation(content);
  return use(AskContext) ?? own;
}
