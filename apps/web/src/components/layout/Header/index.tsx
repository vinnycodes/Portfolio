import Link from 'next/link';

import { Section } from '@/components/layout/Section';
import { ContactMenu } from '@/components/ui/ContactMenu';
import { Reveal } from '@/components/ui/Reveal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { SiteSettings } from '@/types/content';

import styles from './Header.module.scss';
import { HeaderNav } from './HeaderNav';

/**
 * Sticky site header: brand, section nav, theme toggle and contact menu.
 * On load the nav items drop in one after another, followed by the logo,
 * theme toggle and contact button.
 * Server Component; HeaderNav, ThemeToggle and ContactMenu are client islands.
 */
export function Header({ site }: { site: SiteSettings }) {
  const { brand } = site;
  const navItems = site.navigation.filter(({ id }) => id !== 'contact');
  // Entrance order: nav items, then logo, theme toggle and contact.
  const after = navItems.length;

  return (
    <Section.Root
      as="header"
      className={styles.root}
      wrapClassName={styles.bar}
    >
      {/* display: contents keeps the items direct children of the bar. */}
      <Reveal trigger="load" className="contents">
        <Link
          data-reveal-block={after}
          href="/"
          aria-label={`${brand.prefix}${brand.accent}, home`}
          className="flex items-center gap-2 text-xl font-semibold tracking-[-0.02em] no-underline max-compact:gap-1.5 max-compact:text-body"
        >
          <span
            className="text-[1.375rem] max-compact:text-lg"
            aria-hidden="true"
          >
            {brand.emoji}
          </span>
          <span>
            {brand.prefix}
            <span className={styles.accent}>{brand.accent}</span>
          </span>
          <span className={styles.cursor} aria-hidden="true" />
        </Link>

        <HeaderNav items={navItems} shortcuts={site.navigation} />

        <div data-reveal-block={after + 1} className="mr-2.5">
          <ThemeToggle />
        </div>
        <div data-reveal-block={after + 2}>
          <ContactMenu email={site.email} socialLinks={site.socialLinks} />
        </div>
      </Reveal>
    </Section.Root>
  );
}
