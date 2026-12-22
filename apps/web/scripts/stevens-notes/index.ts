/**
 * Loads the cleaned DOAC transcripts into Neon for StevensNotes: cuts each
 * episode into passages, turns them into vectors with OpenAI, and saves
 * both. Run from apps/web, after schema.ts:
 *
 *   node --env-file=.env.local scripts/stevens-notes/index.ts <clean folder>
 *
 * Episodes already in the database are skipped, so it can be stopped and
 * run again, and new episodes are added the same way. Each episode is
 * saved in one transaction: all of its passages or none. At the end it
 * builds the meaning index (HNSW) if it isn't there yet.
 *
 * Cost: about $0.02 per million tokens; all 556 episodes are about 18.5
 * million, so roughly $0.37.
 *
 * @see scripts/stevens-notes/clean-captions.ts for the clean folder
 * @see scripts/stevens-notes/schema.ts for the tables
 */

import { neon, Pool } from '@neondatabase/serverless';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { CaptionLine } from '../../src/lib/stevens-notes/captions.ts';
import { chunk } from '../../src/lib/stevens-notes/chunk.ts';
import { embed, toVector } from '../../src/lib/stevens-notes/embed.ts';

/** Episodes embedded at once; OpenAI limits tokens per minute. */
const AT_ONCE = 3;

interface Episode {
  id: string;
  title: string;
  url: string;
  lines: CaptionLine[];
}

const folder = process.argv[2];
const url = process.env.DATABASE_URL_UNPOOLED;
if (!folder) throw new Error('Usage: index.ts <clean folder>');
if (!url) throw new Error('DATABASE_URL_UNPOOLED is not set.');
const sql = neon(url);

const done = new Set(
  (await sql`SELECT id FROM episodes`).map(({ id }) => id as string)
);
const files = (await readdir(folder)).filter(
  (name) => name.endsWith('.json') && !done.has(name.slice(0, -5))
);
console.log(`${done.size} episodes loaded already, ${files.length} to go.`);

let finished = 0;
let passages = 0;

/**
 * OpenAI allows 1 million embedding tokens a minute; staying under this
 * leaves room for estimates being off. Tokens are about four characters.
 */
const PER_MINUTE = 800_000;
const sent: { at: number; tokens: number }[] = [];

/** Waits until `tokens` more fit in the last minute's budget. */
async function pace(tokens: number) {
  for (;;) {
    const now = Date.now();
    while (sent.length && now - sent[0]!.at > 60_000) sent.shift();
    const used = sent.reduce((sum, item) => sum + item.tokens, 0);
    if (used + tokens <= PER_MINUTE) break;
    await new Promise((resolve) =>
      setTimeout(resolve, 60_000 - (now - sent[0]!.at) + 50)
    );
  }
  sent.push({ at: Date.now(), tokens });
}

async function load(name: string) {
  const episode: Episode = JSON.parse(
    await readFile(join(folder!, name), 'utf8')
  );
  const parts = chunk(episode.lines);
  const texts = parts.map(({ text }) => text);
  await pace(Math.ceil(texts.join(' ').length / 4));
  const vectors = await embed(texts);
  await sql.transaction([
    sql`INSERT INTO episodes (id, title, url)
        VALUES (${episode.id}, ${episode.title}, ${episode.url})`,
    sql`INSERT INTO passages (episode_id, start, text, embedding)
        SELECT ${episode.id}, start, text, embedding::halfvec
        FROM unnest(
          ${parts.map(({ start }) => start)}::real[],
          ${parts.map(({ text }) => text)}::text[],
          ${vectors.map(toVector)}::text[]
        ) AS part (start, text, embedding)`,
  ]);
  finished += 1;
  passages += parts.length;
  if (finished % 25 === 0 || finished === files.length) {
    console.log(`${finished}/${files.length} episodes, ${passages} passages`);
  }
}

// A few at a time: a queue each worker pulls from until it's empty.
const queue = [...files];
await Promise.all(
  Array.from({ length: AT_ONCE }, async () => {
    for (let name = queue.shift(); name; name = queue.shift()) {
      await load(name);
    }
  })
);

// The meaning index, built once over everything. Over a socket rather
// than HTTP, since it can take a few minutes.
const pool = new Pool({ connectionString: url });
const client = await pool.connect();
try {
  console.log('Building the meaning index…');
  // More memory builds faster, but the free plan's compute ran out at
  // 512MB; past this it works partly on disk, which is slower but fits.
  await client.query("SET maintenance_work_mem = '128MB'");
  await client.query(`
    CREATE INDEX IF NOT EXISTS passages_embedding
    ON passages USING hnsw (embedding halfvec_cosine_ops)`);
  const { rows } = await client.query(
    'SELECT count(*)::int AS n FROM passages'
  );
  console.log(`Done: ${rows[0].n} passages indexed.`);
} finally {
  client.release();
  await pool.end();
}
