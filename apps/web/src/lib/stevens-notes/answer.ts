/**
 * The shape of a StevensNotes answer, shared by the route that writes it
 * and the page that reads it.
 *
 * The route's response is plain text, streamed:
 * 1. One line of JSON, `{"sources":[…]}`: the passages found, numbered
 *    from 1 in order.
 * 2. The model's answer: a short heading on the first line, then the
 *    answer citing passages as `[n]`, then a line `Quotes:` and one line
 *    per cited passage, `[n] the line quoted from it`, then a line
 *    `Next questions: A? | B? | C?` with follow-ups, and last a line
 *    `Topic: confidence` naming what it's about, and `Partial: yes` (or
 *    `no`): whether the passages only told part of the story, so the page
 *    offers to look further.
 * 3. Once the answer is done, a line starting with {@link SAVED} and
 *    JSON, `{"saved":{"topic":…,"asked":…}}`, or `{"saved":null}` when
 *    nothing could be saved (lib/stevens-notes/record.ts).
 *
 * {@link readAnswer} turns that (whole or part-way) into what the page
 * shows, keeping only the sources the answer cites, renumbered in the
 * order it cites them.
 *
 * @see app/api/stevens-notes/route.ts
 * @see components/sections/Brief/StevensNotes.tsx
 */

/** A passage as the page receives it. */
export interface SourceNote {
  title: string;
  /** Seconds from the start of the episode. */
  start: number;
  text: string;
  /** The episode at this minute, on YouTube. */
  url: string;
}

/** A cited passage as the page shows it. */
export interface Note {
  /** The line quoted from the passage. */
  text: string;
  /** The episode and minute, e.g. "Simon Sinek: …, at 52:17". */
  label: string;
  url: string;
}

export interface Answer {
  heading: string;
  /** Citations renumbered to match {@link notes}. */
  answer: string;
  notes: Note[];
  /** Follow-up questions, once the answer is done. */
  next: string[];
  /** What it's about in a word or two, once done; `''` if not given. */
  topic: string;
  /** The passages only told part of the story, once done. */
  partial: boolean;
}

/** Where a cited passage is, read back from its link. */
export interface Spot {
  episode: string;
  /** Seconds from the start of the episode. */
  start: number;
}

/** Where the quotes start in the model's answer. */
export const QUOTES = 'Quotes:';
/** Where the follow-up questions start, after the quotes. */
export const NEXT = 'Next questions:';
/** The answer's topic, on the model's last lines. */
export const TOPIC = 'Topic:';
/** Whether the answer is only part of the story, after the topic. */
export const PARTIAL = 'Partial:';
/**
 * Starts the route's last line, after the model's text: the ASCII record
 * separator, which never turns up in an answer.
 */
export const SAVED = '\u001e';

/** Words shown when the model's quote isn't really in the passage. */
const EXCERPT_WORDS = 24;

/** `752` → `"12:32"`, `3725` → `"1:02:05"`. */
export function timestamp(seconds: number) {
  const s = Math.floor(seconds);
  const two = (n: number) => String(n).padStart(2, '0');
  const hours = Math.floor(s / 3600);
  const rest = `${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`;
  return hours ? `${hours}:${rest}` : rest.replace(/^0/, '');
}

/** Letters and digits only, for checking a quote against its passage. */
const bare = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/**
 * The model's quote if it's really in the passage, otherwise the start of
 * the passage, so nothing is ever put in a guest's mouth.
 */
function quote(source: SourceNote, said: string | undefined) {
  const line = said?.trim().replace(/^["“]|["”]$/g, '');
  if (line && bare(line).length > 8 && bare(source.text).includes(bare(line))) {
    return line;
  }
  const words = source.text.replace(/>>\s*/g, '').split(' ');
  const cut = words.slice(0, EXCERPT_WORDS).join(' ');
  return words.length > EXCERPT_WORDS ? `${cut}…` : cut;
}

/**
 * What the page shows for `raw`, the model's text so far. While it's
 * still coming (`done` false), a half-written citation at the end is held
 * back and the notes wait for the end.
 */
export function readAnswer(
  raw: string,
  sources: readonly SourceNote[],
  done: boolean
): Answer {
  const nextAt = raw.search(/next questions?:/i);
  const end = nextAt < 0 ? raw.length : nextAt;
  const at = raw.slice(0, end).indexOf(QUOTES);
  let body = raw.slice(0, at < 0 ? end : at);
  if (!done) {
    // A marker still being written shouldn't flash up as part of the answer.
    const last = body
      .slice(body.lastIndexOf('\n') + 1)
      .trim()
      .toLowerCase();
    const marker = [QUOTES, NEXT].some((m) => m.toLowerCase().startsWith(last));
    if (last && marker) body = body.slice(0, body.lastIndexOf('\n') + 1);
  }
  const newline = body.indexOf('\n');
  const heading = (newline < 0 ? body : body.slice(0, newline))
    .replace(/^#+\s*/, '')
    .replace(/\*/g, '')
    .trim();
  // No markdown on the page: emphasis asterisks are dropped.
  let answer =
    newline < 0
      ? ''
      : body
          .slice(newline + 1)
          .replace(/\*/g, '')
          .trim();
  if (!done) answer = answer.replace(/\[\d*$/, '').trimEnd();

  // Cited sources in the order first cited, numbered from 1.
  const order: number[] = [];
  answer = answer.replace(/\s*\[(\d+)\]/g, (match, n: string) => {
    const i = Number(n) - 1;
    if (!sources[i]) return '';
    if (!order.includes(i)) order.push(i);
    return ` [${order.indexOf(i) + 1}]`;
  });

  const said = new Map<number, string>();
  if (at >= 0) {
    for (const line of raw.slice(at + QUOTES.length, end).split('\n')) {
      const match = line.match(/^\s*\[(\d+)\]\s*(.+)$/);
      if (match) said.set(Number(match[1]) - 1, match[2]!);
    }
  }

  const notes = done
    ? order.map((i) => {
        const source = sources[i]!;
        return {
          text: quote(source, said.get(i)),
          label: `${source.title}, at ${timestamp(source.start)}`,
          url: source.url,
        };
      })
    : [];
  const topicAt = raw.search(/^\s*topic:/im);
  const topic =
    done && topicAt >= 0
      ? raw
          .slice(topicAt)
          .replace(/^\s*topic:/i, '')
          .split('\n')[0]!
          .replace(/[."“”]/g, '')
          .trim()
      : '';
  const partialAt = raw.search(/^\s*partial:/im);
  const partial = done && /^\s*partial:\s*yes/im.test(raw);
  const tail = [topicAt, partialAt].filter((at) => at > nextAt);
  const next =
    done && nextAt >= 0
      ? raw
          .slice(nextAt, tail.length ? Math.min(...tail) : undefined)
          .replace(/^next questions?:/i, '')
          .split('|')
          .map((question) => question.trim().replace(/^["“]|["”]$/g, ''))
          .filter(Boolean)
          .slice(0, 3)
      : [];
  return { heading, answer, notes, next, topic, partial };
}

/** The episode and second a source link points at, or null. */
export function spotOf(url: string): Spot | null {
  const match = url.match(/[?&]v=([\w-]+)&t=(\d+)s/);
  return match ? { episode: match[1]!, start: Number(match[2]) } : null;
}
