/**
 * Turns a YouTube caption file (WebVTT, as downloaded from the DOAC
 * channel) into clean transcript lines, each with the second it starts.
 *
 * Two kinds of file come down:
 * - Auto-captions (most). Every line appears twice: first as it's spoken,
 *   with a `<00:00:01.440><c> word</c>` timing tag before each word, then
 *   again, untagged, as the line above the next one. Only the tagged
 *   lines are new, so only they are kept.
 * - Plain captions (a few). Each cue is new text, sometimes split over
 *   two lines with `&nbsp;`, so each cue becomes one line.
 *
 * Sound cues such as `[Music]` are dropped.
 *
 * @see scripts/stevens-notes/clean-captions.ts — runs it over a folder
 */

export interface CaptionLine {
  /** Seconds from the start of the episode. */
  start: number;
  text: string;
}

const TIMING = /^(\d+):(\d\d):(\d\d)\.(\d{3}) -->/;
const WORD_TAG = /<\d+:\d\d:\d\d\.\d{3}>/;
const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
};

function seconds([, h, m, s, ms]: RegExpMatchArray) {
  return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000;
}

/** Tags gone, entities decoded, sound cues dropped, spaces tidied. */
function clean(text: string) {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/&[#\w]+;/g, (entity) => ENTITIES[entity] ?? entity)
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseCaptions(vtt: string): CaptionLine[] {
  const cues = vtt.replace(/\r/g, '').split(/\n\n+/);
  const tagged = WORD_TAG.test(vtt);
  const lines: CaptionLine[] = [];

  for (const cue of cues) {
    const [timing, ...text] = cue.split('\n');
    const match = timing?.match(TIMING);
    if (!match) continue;
    const kept = tagged ? text.filter((line) => WORD_TAG.test(line)) : text;
    const line = clean(kept.join(' '));
    // Auto-captions sometimes repeat a line word for word.
    if (line && line !== lines.at(-1)?.text) {
      lines.push({ start: seconds(match), text: line });
    }
  }
  return lines;
}

/**
 * The episode's title and YouTube id from a downloaded file's name,
 * `Title [id].en.vtt`. The downloader swaps characters a file name can't
 * hold (`:`, `?`, `|`, `"`, `/`) for full-width look-alikes; they're
 * swapped back.
 */
export function parseFileName(name: string) {
  const match = name.match(/^(.*) \[([\w-]{11})\](?:\.[\w-]+)*\.vtt$/);
  if (!match) return null;
  const title = match[1]
    .replace(/：/g, ':')
    .replace(/？/g, '?')
    .replace(/｜/g, '|')
    .replace(/＂/g, '"')
    .replace(/⧸/g, '/')
    .replace(/＊/g, '*')
    .replace(/\s+/g, ' ')
    .trim();
  return { title, id: match[2] };
}
