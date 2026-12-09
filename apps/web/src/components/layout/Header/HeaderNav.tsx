'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/cn';
import type { NavigationItem } from '@/types/content';

import styles from './Header.module.scss';

interface HeaderNavProps {
  /** Links shown in the nav. */
  items: readonly NavigationItem[];
  /** Items whose `shortcut` key jumps to their section (includes contact). */
  shortcuts: readonly NavigationItem[];
}

/**
 * Section nav; items drop in one after another on load (the Header plays
 * the reveal). Marks the section in the middle of the viewport as current
 * and lets single keys (h, w, p, a, c) jump to sections.
 */
export function HeaderNav({ items, shortcuts }: HeaderNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    items.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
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
      document
        .getElementById(item?.id ?? '')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [shortcuts]);

  return (
    <nav className={styles.nav} aria-label="Primary">
      <ul className="flex gap-0.5">
        {items.map((item, index) => (
          <li key={item.id} data-reveal-block={index}>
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
