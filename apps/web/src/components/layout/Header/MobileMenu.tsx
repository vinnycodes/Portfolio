'use client';

import { useId, useRef } from 'react';

import { Button } from '@/components/ui/Button';
import { ContactMenu } from '@/components/ui/ContactMenu';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { NavigationItem, SiteSettings } from '@/types/content';

import styles from './MobileMenu.module.scss';
import { useActiveSection } from './useActiveSection';

/**
 * Hamburger menu for phones and small tablets: the section links, "Let's work together" and
 * the theme toggle, in a glass panel under the header. (The design hides
 * the links on phones, has no menu, and overflows on small tablets.)
 *
 * The panel is a native popover, which brings Escape, outside taps and
 * focus return. It also draws above the page rather than inside the
 * header, whose own blur would keep the glass from seeing the page.
 *
 * @see {@link HeaderNav} for the links on wider screens.
 */
export function MobileMenu({
  items,
  site,
}: {
  items: readonly NavigationItem[];
  site: SiteSettings;
}) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const activeId = useActiveSection(items);

  return (
    <div className={styles.root}>
      <Button variant="ghost" popoverTarget={id} aria-label="Menu">
        <span className={styles.icon} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </Button>
      <div ref={panelRef} id={id} popover="auto" className={styles.panel}>
        <nav aria-label="Primary">
          <ul className={styles.links}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={() => panelRef.current?.hidePopover()}
                  className="block rounded-2xl px-4 py-3 text-lg font-medium aria-[current]:bg-text/8"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-2 flex items-start gap-3 border-t border-text/12 p-2 pt-4">
          <ContactMenu
            inline
            label={site.contactLabel}
            email={site.email}
            socialLinks={site.socialLinks}
          />
          <ThemeToggle className="size-11" />
        </div>
      </div>
    </div>
  );
}
