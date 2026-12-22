import type { CaptionLine } from './captions';

/**
 * Cuts an episode's caption lines into passages for search: about a
 * minute of speech each, long enough to hold a whole thought, short enough
 * that a match points at one moment.
 *
 * - A passage ends once it reaches {@link TARGET} words, or earlier, from
 *   {@link MIN} words on, where the speaker changes (`>>`), so a turn isn't
 *   split when it doesn't have to be.
 * - It never passes {@link MAX} words, for episodes with long monologues.
 * - The next one starts about {@link OVERLAP} words back, so an idea that
 *   crosses the boundary is whole in at least one of them.
 *
 * @see src/lib/stevens-notes/captions.ts for the lines
 */

export interface Passage {
  /** Seconds from the start of the episode. */
  start: number;
  text: string;
  words: number;
}

export const MIN = 100;
export const TARGET = 160;
export const MAX = 220;
export const OVERLAP = 30;

const count = (text: string) => text.split(' ').length;

export function chunk(lines: readonly CaptionLine[]): Passage[] {
  const passages: Passage[] = [];
  let first = 0;

  while (first < lines.length) {
    let words = 0;
    let last = first;
    for (; last < lines.length; last += 1) {
      const line = lines[last]!;
      const turn = line.text.startsWith('>>') && last > first;
      if (turn && words >= MIN) break;
      if (words + count(line.text) > MAX && last > first) break;
      words += count(line.text);
      if (words >= TARGET) {
        last += 1;
        break;
      }
    }

    passages.push({
      start: lines[first]!.start,
      text: lines
        .slice(first, last)
        .map(({ text }) => text)
        .join(' '),
      words,
    });
    if (last >= lines.length) break;

    // Step back about OVERLAP words, but always move forward.
    let back = last;
    let overlap = 0;
    while (back - 1 > first && overlap < OVERLAP) {
      back -= 1;
      overlap += count(lines[back]!.text);
    }
    first = back;
  }
  return passages;
}
