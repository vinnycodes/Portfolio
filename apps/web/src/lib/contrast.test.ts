import { describe, expect, it } from 'vitest';

import { contrastRatio } from './contrast';

describe('contrastRatio', () => {
  it.each([
    ['light', '#6a6773', '#f5f3ef', '#ffffff'],
    ['dark', '#8e8b9a', '#08080d', '#101018'],
  ])(
    '%s muted text reads on the page and on cards',
    (_, muted, ...surfaces) => {
      for (const surface of surfaces) {
        expect(contrastRatio(muted, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
  );

  it('rejects colors outside the documented six-digit format', () => {
    expect(() => contrastRatio('#fff', '#000000')).toThrow(
      'Expected a six-digit hex color'
    );
  });
});
