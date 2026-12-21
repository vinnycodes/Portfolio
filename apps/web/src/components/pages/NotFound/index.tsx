import { cn } from '@/lib/cn';
import { HOME_HREF } from '@/lib/routes';

import { ExitLink } from './ExitLink';
import styles from './NotFound.module.scss';

const NEXT_STEPS = [
  { href: `${HOME_HREF}#work`, label: 'See my work' },
  { href: `${HOME_HREF}#play`, label: 'Play' },
  { href: `${HOME_HREF}#contact`, label: 'Say hi' },
];

/**
 * Any address with no page (design: #nf). The ball from the tab icon is
 * the 0. Deviations: the design shows it as an overlay with a "4"
 * shortcut, for the mockup's sake; here it is the real 404 page. The
 * eyebrow uses the site's eyebrow style rather than a monospace font, and
 * the tagline the statement style (28px; the design scales 24 to 34px).
 * Leaving is not in the design: the links play an exit first (see
 * {@link ExitLink}), so the page doesn't vanish all at once.
 */
export function NotFound() {
  return (
    <main className={styles.root}>
      <div className="relative max-w-160 p-6">
        <p className={cn('prtfo-eyebrow mb-4.5', styles.rise)}>Error 404</p>
        <h1 className="prtfo-error flex items-end justify-center gap-[0.04em]">
          <span className={styles.digit}>4</span>
          <span className={styles.ball}>
            <span className="sr-only">0</span>
          </span>
          <span className={styles.digit}>4</span>
        </h1>
        <p
          className={cn(
            'prtfo-statement mt-6.5 mb-2',
            styles.rise,
            styles.tagline
          )}
        >
          This page fell off the edge, like the atoms.
        </p>
        <p className={cn('prtfo-description mb-6.5', styles.rise, styles.text)}>
          The link might be old, or I never built that page. Here is where I
          would head next.
        </p>
        <div
          className={cn(
            'flex flex-wrap justify-center gap-2.5',
            styles.rise,
            styles.links
          )}
        >
          <ExitLink
            href={HOME_HREF}
            className={cn('text-ui', styles.link, styles.primary)}
          >
            Take me home
          </ExitLink>
          {NEXT_STEPS.map(({ href, label }) => (
            <ExitLink
              key={href}
              href={href}
              className={cn('text-ui', styles.link)}
            >
              {label}
            </ExitLink>
          ))}
        </div>
      </div>
    </main>
  );
}
