/**
 * Sets up StevensNotes' tables in Neon. Safe to run again: it only adds
 * what's missing. Run from apps/web:
 *
 *   node --env-file=.env.local scripts/stevens-notes/schema.ts
 *
 * - `episodes`: one row per DOAC episode (YouTube id, title, link).
 * - `passages`: about a minute of an episode each, with where it starts,
 *   its text, its meaning as a vector (`embedding`) and its words for
 *   exact search (`search`, kept up to date by Postgres).
 *
 * The meaning index (HNSW) is built by index.ts after loading, which is
 * much faster than updating it row by row.
 *
 * @see scripts/stevens-notes/index.ts for loading the passages
 * @see docs/plans/stevens-notes-rag-plan.md
 */

import { neon } from '@neondatabase/serverless';

import { DIMENSIONS } from '../../src/lib/stevens-notes/embed.ts';

const url = process.env.DATABASE_URL_UNPOOLED;
if (!url) throw new Error('DATABASE_URL_UNPOOLED is not set.');
const sql = neon(url);

// pgvector: vector types, distance operators and indexes.
await sql`CREATE EXTENSION IF NOT EXISTS vector`;

await sql`
  CREATE TABLE IF NOT EXISTS episodes (
    id text PRIMARY KEY,
    title text NOT NULL,
    url text NOT NULL
  )`;

// halfvec stores each number in 2 bytes instead of 4: half the space, and
// no difference that search can notice.
await sql.query(`
  CREATE TABLE IF NOT EXISTS passages (
    id bigserial PRIMARY KEY,
    episode_id text NOT NULL REFERENCES episodes (id) ON DELETE CASCADE,
    start real NOT NULL,
    text text NOT NULL,
    embedding halfvec(${DIMENSIONS}) NOT NULL,
    search tsvector GENERATED ALWAYS AS (to_tsvector('english', text)) STORED
  )`);

await sql`CREATE INDEX IF NOT EXISTS passages_episode ON passages (episode_id)`;
await sql`CREATE INDEX IF NOT EXISTS passages_search ON passages USING gin (search)`;

const [{ version }] = await sql`
  SELECT extversion AS version FROM pg_extension WHERE extname = 'vector'`;
console.log(`Ready (pgvector ${version}).`);
