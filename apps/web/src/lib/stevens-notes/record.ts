import { neon } from '@neondatabase/serverless';

/**
 * What StevensNotes keeps: the topics people ask about (the brief's
 * "Topics") and a count of what happens (its "warehouse"). Never the
 * question itself, an IP or anything that tells visitors apart.
 *
 * Rows are kept per environment (`VERCEL_ENV`, or "development"), so
 * local tries and previews don't count towards the live site.
 *
 * Recording never gets in the way: if Neon is down, the answer still
 * goes out and the page says nothing was saved.
 *
 * @see scripts/stevens-notes/schema.ts for the tables
 * @see components/sections/Brief/brief.ts for how the brief shows it
 */

/** What was saved for an answer, as the page shows it. */
export interface Saved {
  /** The topic counted, or null when nothing was found to save. */
  topic: string | null;
  /** How many times the topic has been asked, this one included. */
  asked: number;
}

/** What can happen, as counted in `events`. */
export type EventKind =
  'answered' | 'no match' | 'looked further' | 'opened episode';

const ENV = process.env.VERCEL_ENV ?? 'development';
/** Longest topic kept, in characters. */
const MAX_TOPIC = 40;

const db = () => {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set.');
  return neon(url);
};

/** `"Building Confidence!"` → `"building confidence"`, or `''`. */
export function cleanTopic(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^\p{L}\p{N}' -]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TOPIC)
    .trim();
}

/**
 * Counts an answer: its topic in `topics` and an event in `events`. With
 * no sources cited (or no topic) only the event is kept, as a gap to fill.
 */
export async function recordAnswer(
  topic: string,
  cited: number
): Promise<Saved> {
  const sql = db();
  const name = cited ? cleanTopic(topic) : '';
  const kind: EventKind = cited ? 'answered' : 'no match';
  if (!name) {
    await sql`INSERT INTO events (env, kind, sources) VALUES (${ENV}, ${kind}, ${cited})`;
    return { topic: null, asked: 0 };
  }
  const [row] = await sql`
    WITH logged AS (
      INSERT INTO events (env, kind, sources) VALUES (${ENV}, ${kind}, ${cited})
    )
    INSERT INTO topics (env, topic) VALUES (${ENV}, ${name})
    ON CONFLICT (env, topic)
      DO UPDATE SET asked = topics.asked + 1, last_asked = now()
    RETURNING asked`;
  return { topic: name, asked: Number(row?.asked ?? 1) };
}

/**
 * Counts a look further: an event, and the topic's count as it stands
 * (the question was already counted when first asked).
 */
export async function recordFurther(
  topic: string,
  cited: number
): Promise<Saved> {
  const sql = db();
  const name = cleanTopic(topic);
  const [row] = await sql`
    WITH logged AS (
      INSERT INTO events (env, kind, sources)
      VALUES (${ENV}, 'looked further', ${cited})
    )
    SELECT asked FROM topics WHERE env = ${ENV} AND topic = ${name}`;
  return { topic: name || null, asked: Number(row?.asked ?? 0) };
}

/** Counts an episode opened from an answer. */
export async function recordEvent(kind: EventKind): Promise<void> {
  await db()`INSERT INTO events (env, kind) VALUES (${ENV}, ${kind})`;
}
