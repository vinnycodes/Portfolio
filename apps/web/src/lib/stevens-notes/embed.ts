/**
 * Turns text into vectors for StevensNotes' meaning search, with OpenAI's
 * small embedding model. Passages and questions must go through the same
 * model and size, or their vectors can't be compared.
 *
 * 512 numbers per vector instead of the model's 1,536: the model is
 * trained so the first ones carry most of the meaning, and the smaller
 * size keeps 90,000 passages well inside Neon's free storage.
 *
 * Uses its own key (`STEVENS_NOTES_OPENAI_API_KEY`), so StevensNotes'
 * spending is separate from Ask Vinny's.
 */

import OpenAI from 'openai';

export const MODEL = 'text-embedding-3-small';
export const DIMENSIONS = 512;

let client: OpenAI | undefined;

function openai() {
  const apiKey = process.env.STEVENS_NOTES_OPENAI_API_KEY;
  if (!apiKey) throw new Error('STEVENS_NOTES_OPENAI_API_KEY is not set.');
  // Loading every episode runs into the per-minute token limit; the
  // client waits as long as OpenAI asks and tries again.
  client ??= new OpenAI({ apiKey, maxRetries: 10 });
  return client;
}

/** Vectors for `texts`, in the same order. */
export async function embed(texts: readonly string[]): Promise<number[][]> {
  const { data } = await openai().embeddings.create({
    model: MODEL,
    dimensions: DIMENSIONS,
    input: [...texts],
  });
  return data
    .sort((a, b) => a.index - b.index)
    .map(({ embedding }) => embedding);
}

/** A vector as pgvector reads it: `[0.1,0.2,…]`. */
export function toVector(values: readonly number[]) {
  return `[${values.join(',')}]`;
}
