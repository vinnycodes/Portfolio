import { neon } from '@neondatabase/serverless';

import { embed, toVector } from './embed';

/**
 * Finds the DOAC passages that best answer a question, for StevensNotes.
 *
 * Two searches run in one query and are merged:
 * - by meaning (the question's vector against each passage's), which
 *   finds "asking for a raise" in a talk about salary;
 * - by exact words (Postgres full-text search, any of the question's
 *   words, ranked by how many and how close), which finds names and
 *   phrases like "burnout" or "7-11-4" that meaning search can miss.
 *
 * Each list is ranked on its own, then merged by reciprocal rank fusion:
 * a passage scores `1 / (60 + rank)` in each list it's in, so one near
 * the top of both beats one at the top of only one.
 * At most {@link PER_EPISODE} passages come from one episode, so a long
 * episode can't take every place.
 *
 * @see scripts/stevens-notes/schema.ts for the tables and indexes
 * @see docs/decisions/011-stevens-notes-search.md
 */

export interface Source {
  /** YouTube video id. */
  episode: string;
  title: string;
  /** Seconds from the start of the episode. */
  start: number;
  text: string;
}

/**
 * Passages handed to the answer: the best of every episode's, enough for
 * an answer that spans ten or more guests without drowning the model.
 */
export const RESULTS = 20;
const PER_EPISODE = 2;
/** How far down each list is read before merging. */
const DEPTH = 60;
/** Reciprocal rank fusion's usual constant. */
const K = 60;

export async function search(question: string): Promise<Source[]> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set.');
  const sql = neon(url);
  const [vector] = await embed([question]);
  const v = toVector(vector!);

  const rows = await sql`
    WITH meaning AS (
      SELECT id, row_number() OVER () AS rank FROM (
        SELECT id FROM passages
        ORDER BY embedding <=> ${v}::halfvec
        LIMIT ${DEPTH}
      ) AS nearest
    ),
    words AS (
      SELECT id, row_number() OVER (ORDER BY ts_rank_cd(search, q) DESC) AS rank
      -- Any of the question's words, not all; ranking favours more of them.
      FROM passages,
        CAST(replace(plainto_tsquery('english', ${question})::text, '&', '|') AS tsquery) AS q
      WHERE search @@ q
      ORDER BY ts_rank_cd(search, q) DESC
      LIMIT ${DEPTH}
    ),
    merged AS (
      SELECT id, sum(1.0 / (${K} + rank)) AS score
      FROM (SELECT * FROM meaning UNION ALL SELECT * FROM words) AS both_lists
      GROUP BY id
    ),
    capped AS (
      SELECT p.episode_id, p.start, p.text, m.score,
        row_number() OVER (PARTITION BY p.episode_id ORDER BY m.score DESC) AS nth
      FROM merged m JOIN passages p ON p.id = m.id
    )
    SELECT c.episode_id AS episode, e.title, c.start, c.text
    FROM capped c JOIN episodes e ON e.id = c.episode_id
    WHERE c.nth <= ${PER_EPISODE}
    ORDER BY c.score DESC
    LIMIT ${RESULTS}`;

  return rows as Source[];
}

/** The episode at the passage's minute, e.g. `…watch?v=abc&t=752s`. */
export function sourceUrl({ episode, start }: Source) {
  return `https://www.youtube.com/watch?v=${episode}&t=${Math.floor(start)}s`;
}
