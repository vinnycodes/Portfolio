import * as prismic from '@prismicio/client';
import type { Content } from '@prismicio/client';
import { cache } from 'react';

import { createClient } from '@/lib/prismic';
import type { FaqEntry } from '@/types/content';

import { toAnswerText } from './answer-text';

/** Every published `ask_answer`, oldest first. */
const getAnswers = cache((): Promise<Content.AskAnswerDocument[]> =>
  createClient().getAllByType('ask_answer', {
    orderings: { field: 'document.first_publication_date' },
  })
);

/**
 * The questions marked as suggested in Prismic, with their approved
 * answers. The chat offers these and answers them as written, without
 * calling the model.
 */
export async function getSuggestedAnswers(): Promise<FaqEntry[]> {
  const answers = await getAnswers();
  return answers
    .filter(({ data }) => data.suggested && data.question)
    .map(({ data }) => ({
      status: 'verified',
      question: data.question ?? '',
      answer: toAnswerText(data.answer),
    }));
}

/**
 * Everything the model answers from: the background document, then every
 * question and approved answer. Kept in a stable order so each request
 * starts the same way and OpenAI can reuse its cached copy.
 *
 * @see app/api/ask/route.ts
 * @see docs/decisions/010-ask-vinny.md
 */
export const getAskMaterial = cache(async (): Promise<string> => {
  const [answers, background] = await Promise.all([
    getAnswers(),
    createClient()
      .getSingle('ask_background')
      .catch((error: unknown) => {
        if (error instanceof prismic.NotFoundError) return undefined;
        throw error;
      }),
  ]);

  const parts: string[] = [];
  if (background) {
    parts.push(`# Background\n\n${toAnswerText(background.data.background)}`);
  }
  parts.push(
    '# Questions and approved answers',
    ...answers
      .filter(({ data }) => data.question)
      .map(({ data }) => `## ${data.question}\n\n${toAnswerText(data.answer)}`)
  );
  return parts.join('\n\n');
});
