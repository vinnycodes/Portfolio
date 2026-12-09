import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

/** Longest class list allowed in markup (docs/decisions/008). */
const LIMIT = 100;

const components = fileURLToPath(new URL('../components', import.meta.url));
const files = (readdirSync(components, { recursive: true }) as string[])
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => join(components, file));

/**
 * Class lists in a file that are over the limit. Looks at every string, as
 * lists are also passed to `cn()` and kept in constants; one counts as a
 * class list if it has several words like `px-4` or `hover:underline`.
 */
function longClassLists(source: string) {
  const strings = source.matchAll(/(?<! d=)(["'`])(.*?)\1/g);
  return [...strings]
    .map(([, , text]) => text)
    .filter(
      (text) =>
        text.length > LIMIT &&
        text.split(' ').filter((word) => /^-?[a-z]+[-:]\S/.test(word)).length >
          3
    );
}

describe('class lists', () => {
  it('finds ones that are too long', () => {
    const long = 'px-4 py-2 mt-4 mb-4 '.repeat(6);
    expect(longClassLists(`<p className="${long}" />`)).toHaveLength(1);
    expect(longClassLists(`cn('${long}', active)`)).toHaveLength(1);
    expect(longClassLists('<p className="px-4 py-2" />')).toHaveLength(0);
  });

  it.each(files)('%s moves long ones into an SCSS module', (file) => {
    expect(longClassLists(readFileSync(file, 'utf8'))).toEqual([]);
  });
});
