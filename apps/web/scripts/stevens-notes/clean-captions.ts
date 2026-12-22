/**
 * Cleans a folder of DOAC caption files into one JSON transcript per
 * episode, for StevensNotes to index. Run from apps/web:
 *
 *   node scripts/stevens-notes/clean-captions.ts <captions folder> <out folder>
 *
 * Each `<id>.json` holds `{ id, title, url, lines: [{ start, text }] }`.
 * The transcripts are the podcast's, so the output stays out of the repo.
 *
 * @see src/lib/stevens-notes/captions.ts for the parsing
 */

import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import {
  parseCaptions,
  parseFileName,
} from '../../src/lib/stevens-notes/captions.ts';

const [from, to] = process.argv.slice(2);
if (!from || !to) {
  console.error('Usage: clean-captions.ts <captions folder> <out folder>');
  process.exit(1);
}

await mkdir(to, { recursive: true });
let episodes = 0;
let words = 0;
const skipped: string[] = [];

for (const name of (await readdir(from)).sort()) {
  const episode = parseFileName(name);
  if (!episode) continue;
  const lines = parseCaptions(await readFile(join(from, name), 'utf8'));
  if (!lines.length) {
    skipped.push(name);
    continue;
  }
  const url = `https://www.youtube.com/watch?v=${episode.id}`;
  await writeFile(
    join(to, `${episode.id}.json`),
    JSON.stringify({ ...episode, url, lines })
  );
  episodes += 1;
  words += lines.reduce((sum, { text }) => sum + text.split(' ').length, 0);
}

console.log(`${episodes} episodes, ${words.toLocaleString()} words`);
if (skipped.length) console.log(`No captions in: ${skipped.join(', ')}`);
