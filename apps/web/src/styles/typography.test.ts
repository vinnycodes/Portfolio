import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const components = fileURLToPath(new URL('../components', import.meta.url));
const textProperties =
  /^\s*(font(-size|-family|-weight|-style)?|line-height|letter-spacing|text-transform)\s*:/m;

const modules = (readdirSync(components, { recursive: true }) as string[])
  .filter((file) => file.endsWith('.module.scss'))
  .map((file) => join(components, file));

describe('typography', () => {
  it.each(modules)(
    '%s uses prtfo-* roles instead of declaring text styles',
    (file) => {
      expect(readFileSync(file, 'utf8')).not.toMatch(textProperties);
    }
  );
});
