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
 * - by episode title: when the question shares two or more words with a
 *   title ("Simon Sinek", "7, 11, 4"), the best passages of up to
 *   {@link TITLES} such episodes, so a guest or episode named in the
 *   question is found even if no passage says the name.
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
/** Episodes the title search can add, and the words they must share. */
const TITLES = 4;
const TITLE_WORDS = 2;
/**
 * A named episode counts double: naming a guest or episode is a stronger
 * signal than one passage matching the words.
 */
const TITLE_WEIGHT = 2;

/** `"7-11-4"` → `"7 11 4"`, so numbers match titles like "7,11,4". */
const forWords = (question: string) =>
  question.replace(/(\d)[-–,./](?=\d)/g, '$1 ');

/** How wide a search goes: passages returned, and at most per episode. */
interface Reach {
  results: number;
  perEpisode: number;
}

const NORMAL: Reach = { results: RESULTS, perEpisode: PER_EPISODE };
/** Looking further: more passages, and more of each episode. */
const WIDER: Reach = { results: 30, perEpisode: 4 };
/** Around each cited passage: from a minute before to six after. */
const BEFORE = 60;
const AFTER = 360;
const AROUND = 6;
/** Cited passages read around, at most. */
export const MAX_SPOTS = 3;

export async function search(
  question: string,
  { results, perEpisode }: Reach = NORMAL
): Promise<Source[]> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set.');
  const sql = neon(url);
  const [vector] = await embed([question]);
  const v = toVector(vector!);
  const words = forWords(question);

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
        CAST(replace(plainto_tsquery('english', ${words})::text, '&', '|') AS tsquery) AS q
      WHERE search @@ q
      ORDER BY ts_rank_cd(search, q) DESC
      LIMIT ${DEPTH}
    ),
    asked AS (
      SELECT tsvector_to_array(to_tsvector('english', ${words})) AS lexemes
    ),
    titled AS (
      SELECT e.id, cardinality(ARRAY(
        SELECT unnest(tsvector_to_array(to_tsvector('english', e.title)))
        INTERSECT SELECT unnest(a.lexemes)
      )) AS shared
      FROM episodes e, asked a
    ),
    named AS (
      SELECT id, shared FROM titled
      WHERE shared >= ${TITLE_WORDS}
      ORDER BY shared DESC
      LIMIT ${TITLES}
    ),
    titles AS (
      SELECT id, row_number() OVER (ORDER BY nth, shared DESC) AS rank FROM (
        SELECT p.id, n.shared,
          row_number() OVER (PARTITION BY p.episode_id ORDER BY p.embedding <=> ${v}::halfvec) AS nth
        FROM passages p JOIN named n ON n.id = p.episode_id
      ) AS ranked
      WHERE nth <= ${perEpisode * 2}
    ),
    merged AS (
      SELECT id, sum(weight / (${K} + rank)) AS score
      FROM (
        SELECT id, rank, 1.0 AS weight FROM meaning
        UNION ALL SELECT id, rank, 1.0 FROM words
        UNION ALL SELECT id, rank, ${TITLE_WEIGHT} FROM titles
      ) AS lists
      GROUP BY id
    ),
    capped AS (
      SELECT p.episode_id, p.start, p.text, m.score,
        row_number() OVER (PARTITION BY p.episode_id ORDER BY m.score DESC) AS nth
      FROM merged m JOIN passages p ON p.id = m.id
    )
    SELECT c.episode_id AS episode, e.title, c.start, c.text
    FROM capped c JOIN episodes e ON e.id = c.episode_id
    WHERE c.nth <= ${perEpisode}
    ORDER BY c.score DESC
    LIMIT ${results}`;

  return rows as Source[];
}

/**
 * Looking further into an answer that told only part of the story: the
 * passages just around the ones it cited (where "he explains it later"
 * would be), then a wider search of every episode. Duplicates dropped.
 */
export async function searchFurther(
  question: string,
  spots: readonly { episode: string; start: number }[]
): Promise<Source[]> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set.');
  const sql = neon(url);
  const picked = spots.slice(0, MAX_SPOTS);
  const [around, wider] = await Promise.all([
    picked.length
      ? sql`
          SELECT episode, title, start, text FROM (
            SELECT p.episode_id AS episode, e.title, p.start, p.text, s.nth,
              row_number() OVER (PARTITION BY s.nth ORDER BY p.start) AS k
            FROM unnest(${picked.map((spot) => spot.episode)}::text[],
                        ${picked.map((spot) => spot.start)}::real[])
              WITH ORDINALITY AS s(episode, start, nth)
            JOIN passages p ON p.episode_id = s.episode
              AND p.start BETWEEN s.start - ${BEFORE} AND s.start + ${AFTER}
            JOIN episodes e ON e.id = p.episode_id
          ) AS near
          WHERE k <= ${AROUND}
          ORDER BY nth, start`
      : [],
    search(question, WIDER),
  ]);
  const seen = new Set<string>();
  return [...(around as Source[]), ...wider].filter((source) => {
    const key = `${source.episode} ${source.start}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** The episode at the passage's minute, e.g. `…watch?v=abc&t=752s`. */
export function sourceUrl({ episode, start }: Source) {
  return `https://www.youtube.com/watch?v=${episode}&t=${Math.floor(start)}s`;
}
