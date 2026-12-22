import { describe, expect, it } from 'vitest';

import { readAnswer, type SourceNote, spotOf, timestamp } from './answer';

const source = (title: string, text: string): SourceNote => ({
  title,
  start: 752,
  text,
  url: `https://youtu.be/${title}`,
});

const SOURCES = [
  source('A', 'you have to ask for the raise in the middle of the year'),
  source('B', '>> the price is the signal of how good you are at it'),
  source('C', 'sleep is the foundation of everything else we do'),
];

const RAW = `Ask mid-year
Ask before review season [2]. Price signals quality [2][3].
Quotes:
[2] "the price is the signal of how good you are"
[3] something nobody said at all
Next questions: When should I ask? | What if they say no?`;

describe('readAnswer', () => {
  it('keeps the cited sources, renumbered in order of citing', () => {
    const { heading, answer, notes } = readAnswer(RAW, SOURCES, true);
    expect(heading).toBe('Ask mid-year');
    expect(answer).toBe(
      'Ask before review season [1]. Price signals quality [1] [2].'
    );
    expect(notes.map(({ url }) => url)).toEqual([
      'https://youtu.be/B',
      'https://youtu.be/C',
    ]);
    expect(notes[0]!.label).toBe('B, at 12:32');
  });

  it('reads the follow-up questions once done', () => {
    expect(readAnswer(RAW, SOURCES, true).next).toEqual([
      'When should I ask?',
      'What if they say no?',
    ]);
    expect(readAnswer(RAW, SOURCES, false).next).toEqual([]);
  });

  it('holds back a marker still being written', () => {
    const part = readAnswer('Heading\nThe answer.\nQuo', SOURCES, false);
    expect(part.answer).toBe('The answer.');
  });

  it('uses a quote only if the passage really says it', () => {
    const { notes } = readAnswer(RAW, SOURCES, true);
    expect(notes[0]!.text).toBe('the price is the signal of how good you are');
    expect(notes[1]!.text).toBe(SOURCES[2]!.text);
  });

  it('holds back a half-written citation and the notes while streaming', () => {
    const part = readAnswer('Ask mid-year\nAsk early [', SOURCES, false);
    expect(part).toEqual({
      heading: 'Ask mid-year',
      answer: 'Ask early',
      notes: [],
      next: [],
      topic: '',
      partial: false,
    });
  });

  it('reads the topic line, apart from the follow-ups', () => {
    const { next, topic } = readAnswer(
      'H\nAsk early [1].\nNext questions: When? | How much?\nTopic: Salary.',
      SOURCES,
      true
    );
    expect(next).toEqual(['When?', 'How much?']);
    expect(topic).toBe('Salary');
  });

  it('reads whether the answer is partial, apart from the follow-ups', () => {
    const { next, topic, partial } = readAnswer(
      'H\nLittle on it [1].\nNext questions: A? | B?\nTopic: parents\nPartial: yes',
      SOURCES,
      true
    );
    expect(next).toEqual(['A?', 'B?']);
    expect(topic).toBe('parents');
    expect(partial).toBe(true);
  });

  it('reads where a source link points', () => {
    expect(spotOf('https://www.youtube.com/watch?v=ab_C-1&t=752s')).toEqual({
      episode: 'ab_C-1',
      start: 752,
    });
    expect(spotOf('')).toBeNull();
  });

  it('drops markdown emphasis', () => {
    const { heading, answer } = readAnswer(
      '**Big** idea\nHe loved *The Social Network* [1].',
      SOURCES,
      true
    );
    expect(heading).toBe('Big idea');
    expect(answer).toBe('He loved The Social Network [1].');
  });

  it('drops citations to sources that don’t exist', () => {
    const { answer, notes } = readAnswer(
      'H\nNo such thing [9].',
      SOURCES,
      true
    );
    expect(answer).toBe('No such thing.');
    expect(notes).toEqual([]);
  });
});

describe('timestamp', () => {
  it('writes minutes, and hours when there are any', () => {
    expect(timestamp(5)).toBe('0:05');
    expect(timestamp(752)).toBe('12:32');
    expect(timestamp(3725)).toBe('1:02:05');
  });
});
