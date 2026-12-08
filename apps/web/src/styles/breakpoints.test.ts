import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const read = (path: string) =>
  readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8');

const collect = (source: string, pattern: RegExp) =>
  Object.fromEntries([...source.matchAll(pattern)].map(([, k, v]) => [k, v]));

describe('breakpoints', () => {
  it('SCSS map mirrors the Tailwind @theme breakpoints', () => {
    const tailwind = collect(
      read('./tailwind.css'),
      /--breakpoint-([a-z]+):\s*([\d.]+rem);/g
    );
    const scss = collect(
      read('./scss/_variables.scss')
        .split('$breakpoints: (')[1]!
        .split(');')[0]!,
      /([a-z]+):\s*([\d.]+rem)/g
    );

    expect(Object.keys(tailwind).length).toBeGreaterThan(0);
    expect(scss).toEqual(tailwind);
  });
});
