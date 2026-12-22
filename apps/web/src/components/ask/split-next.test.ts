import { describe, expect, it } from 'vitest';

import { splitNext } from './split-next';

describe('splitNext', () => {
  it('splits off the follow-up questions the answer ends on', () => {
    expect(
      splitNext(
        'He leads with Focus.\nNext questions: What drives him? | Can I download it?'
      )
    ).toEqual({
      answer: 'He leads with Focus.',
      next: ['What drives him?', 'Can I download it?'],
    });
  });

  it('still reads the single-question marker', () => {
    expect(
      splitNext('He leads with Focus.\nNext question: What drives him?')
    ).toEqual({ answer: 'He leads with Focus.', next: ['What drives him?'] });
  });

  it('holds back a last line that may still become the marker', () => {
    expect(splitNext('He leads with Focus.\nNext qu')).toEqual({
      answer: 'He leads with Focus.',
      next: [],
    });
  });

  it('leaves an answer without the marker as it is', () => {
    expect(splitNext('Los Angeles, California.')).toEqual({
      answer: 'Los Angeles, California.',
      next: [],
    });
  });
});
