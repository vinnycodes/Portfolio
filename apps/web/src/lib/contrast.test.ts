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

  it('documents the old homepage’s stronger light muted text', () => {
    expect(contrastRatio('#6a6773', '#d3c9f3')).toBeLessThan(4.5);
    expect(contrastRatio('#514d5a', '#d3c9f3')).toBeGreaterThanOrEqual(4.5);
  });

  it('documents the old homepage’s stronger dark muted text', () => {
    expect(contrastRatio('#8e8b9a', '#282051')).toBeLessThan(4.5);
    expect(contrastRatio('#b6b2c0', '#282051')).toBeGreaterThanOrEqual(4.5);
  });

  it('rejects colors outside the documented six-digit format', () => {
    expect(() => contrastRatio('#fff', '#000000')).toThrow(
      'Expected a six-digit hex color'
    );
  });
});
