import { cn } from '@/lib/cn';
import { Container } from '@/components/layout/Container';
import type { NavigationItem, SiteSettings } from '@/types/content';

import styles from './Header.module.scss';

interface HeaderProps {
  activeId?: NavigationItem['id'];
  site: SiteSettings;
}

/**
 * Sticky site header: brand link, primary navigation (hidden below the
 * compact breakpoint) and a contact call to action.
 *
 * @param activeId - Navigation item marked `aria-current="location"`.
 */
export function Header({ activeId, site }: HeaderProps) {
  return (
    <header className={styles.root}>
      <Container className={styles.bar}>
        <a
          className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight no-underline"
          href="#home"
          aria-label={`${site.name}, home`}
        >
          <span
            className={cn(
              styles.mark,
              'grid size-7 place-items-center rounded-full font-display font-normal text-white'
            )}
            aria-hidden="true"
          >
            V
          </span>
          <span className="max-compact:max-w-28 max-compact:truncate">
            {site.name}
          </span>
        </a>

        <nav className={styles.nav} aria-label="Primary navigation">
          <ul className="flex w-max gap-1">
            {site.navigation
              .filter(({ id }) => id !== 'contact')
              .map((item) => (
                <li key={item.id}>
                  <a
                    className={cn(
                      styles.link,
                      'inline-flex min-h-9 items-center gap-2 prtfo-label rounded-lg px-3 no-underline'
                    )}
                    href={item.href}
                    aria-current={activeId === item.id ? 'location' : undefined}
                  >
                    {item.label}
                    {item.shortcut ? (
                      <kbd
                        className="rounded-[0.3125rem] border border-border px-1.5 font-sans text-[0.6875rem] font-medium text-text-subtle"
                        aria-hidden="true"
                      >
                        {item.shortcut}
                      </kbd>
                    ) : null}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <a
          className={cn(
            styles.cta,
            'inline-grid min-h-9 place-items-center rounded-full bg-action px-4 text-sm font-semibold text-action-text no-underline max-compact:px-3'
          )}
          href={`mailto:${site.email}`}
        >
          Let’s work together
        </a>
      </Container>
    </header>
  );
}
