import { describe, expect, it } from 'vitest';

import { parseCaptions, parseFileName } from './captions';

/** Auto-captions pad cues with lines of one space, which editors strip. */
const SPACE = ' ';

const AUTO = `WEBVTT
Kind: captions
Language: en

00:00:00.000 --> 00:00:01.189 align:start position:0%
${SPACE}
the<00:00:00.160><c> single</c><00:00:00.399><c> greatest</c>

00:00:01.189 --> 00:00:01.199 align:start position:0%
the single greatest
${SPACE}

00:00:01.199 --> 00:00:03.189 align:start position:0%
the single greatest
lesson<00:00:01.439><c> I</c><00:00:01.520><c> learned</c>

00:00:03.189 --> 00:00:04.000 align:start position:0%
[Music]<00:00:03.300><c> &amp;</c><00:00:03.500><c> more</c>
`;

const PLAIN = `WEBVTT
Kind: captions
Language: en

00:00:00.120 --> 00:00:02.700
I've been asked by the FBI

00:00:02.700 --> 00:00:06.180
to help with the FBI&nbsp;
or the police

00:00:06.180 --> 00:00:11.880
[Music] [Applause]
`;

describe('parseCaptions', () => {
  it('keeps each auto-caption line once, with its start', () => {
    expect(parseCaptions(AUTO)).toEqual([
      { start: 0, text: 'the single greatest' },
      { start: 1.199, text: 'lesson I learned' },
      { start: 3.189, text: '& more' },
    ]);
  });

  it('joins plain caption cues and drops sound cues', () => {
    expect(parseCaptions(PLAIN)).toEqual([
      { start: 0.12, text: "I've been asked by the FBI" },
      { start: 2.7, text: 'to help with the FBI or the police' },
    ]);
  });
});

describe('parseFileName', () => {
  it('reads the title and id, restoring swapped characters', () => {
    expect(
      parseFileName(
        'Simon Sinek： The Advice Young People NEED To Hear ｜ E176 [NcaQUH2K-wo].en.vtt'
      )
    ).toEqual({
      title: 'Simon Sinek: The Advice Young People NEED To Hear | E176',
      id: 'NcaQUH2K-wo',
    });
  });

  it('ignores files that are not captions', () => {
    expect(parseFileName('.DS_Store')).toBeNull();
  });
});
