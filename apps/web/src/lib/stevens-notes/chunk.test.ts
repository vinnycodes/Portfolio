import { describe, expect, it } from 'vitest';

import type { CaptionLine } from './captions';
import { chunk, MAX, TARGET } from './chunk';

/** `n` lines of ten words each, two seconds apart. */
function lines(n: number, turnAt?: number): CaptionLine[] {
  return Array.from({ length: n }, (_, i) => ({
    start: i * 2,
    text: `${i === turnAt ? '>> ' : ''}${`w${i} `.repeat(10).trim()}`,
  }));
}

describe('chunk', () => {
  it('fills passages to the target and overlaps them', () => {
    const passages = chunk(lines(40));
    expect(passages[0]).toMatchObject({ start: 0, words: TARGET });
    // The second starts three lines (30 words) before the first ended.
    expect(passages[1]!.start).toBe(13 * 2);
    expect(passages.at(-1)!.text).toContain('w39');
  });

  it('breaks at a change of speaker once long enough', () => {
    const passages = chunk(lines(40, 12));
    expect(passages[0]!.words).toBe(120);
    expect(passages[1]!.text.startsWith('w')).toBe(true);
  });

  it('never passes the maximum', () => {
    const long = [{ start: 0, text: 'word '.repeat(MAX + 50).trim() }];
    expect(chunk([...long, ...lines(5)])[0]!.words).toBe(MAX + 50);
    expect(chunk(lines(60)).every(({ words }) => words <= MAX)).toBe(true);
  });

  it('keeps a short episode whole', () => {
    expect(chunk(lines(3))).toEqual([
      expect.objectContaining({ start: 0, words: 30 }),
    ]);
  });
});
