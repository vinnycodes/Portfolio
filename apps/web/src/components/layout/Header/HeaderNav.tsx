'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/cn';
import { shortcutsEnabled } from '@/lib/shortcuts';
import type { NavigationItem } from '@/types/content';

import styles from './Header.module.scss';
import { useActiveSection } from './useActiveSection';

interface HeaderNavProps {
  /** Links shown in the nav. */
  items: readonly NavigationItem[];
  /** Items whose `shortcut` key jumps to their section (includes contact). */
  shortcuts: readonly NavigationItem[];
}

/**
 * Section nav; items drop in one after another on load (the Header plays
 * the reveal). Marks the section in the middle of the viewport as current
 * and lets single keys (h, w, p, a, c) jump to sections, unless the nav is
 * hidden (small screens) or the visitor has turned them off. Items marked
 * `wideOnly` drop out below the wide breakpoint so the row fits.
 *
 * @see components/layout/Footer/ShortcutsToggle.tsx for the off switch.
 */
export function HeaderNav({ items, shortcuts }: HeaderNavProps) {
  const activeId = useActiveSection(items);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (!shortcutsEnabled() || !navRef.current?.checkVisibility()) return;
      // An open case study covers the page: don't scroll behind it.
      if (document.querySelector('[aria-modal="true"]')) return;
      if (
        (event.target as HTMLElement).closest(
          'input, textarea, [contenteditable]'
        )
      )
        return;
      const item = shortcuts.find(
        (s) => s.shortcut === event.key.toLowerCase()
      );
      // Glides or jumps by the page's scroll-behavior (styles/global.scss).
      document.getElementById(item?.id ?? '')?.scrollIntoView();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [shortcuts]);

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Primary">
      <ul className="flex gap-0.5">
        {items.map((item, index) => (
          <li
            key={item.id}
            data-reveal-block={index}
            className={item.wideOnly ? 'max-wide:hidden' : undefined}
          >
            <a
              className={cn('text-ui', styles.link)}
              href={item.href}
              aria-current={activeId === item.id ? 'location' : undefined}
            >
              {item.label}
              {item.shortcut ? (
                <kbd
                  className={cn(
                    'font-sans text-[0.6875rem] font-medium',
                    styles.kbd
                  )}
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
  );
}
