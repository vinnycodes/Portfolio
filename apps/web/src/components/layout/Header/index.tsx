import Link from 'next/link';

import { Section } from '@/components/layout/Section';
import { ContactMenu } from '@/components/ui/ContactMenu';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { SiteSettings } from '@/types/content';

import styles from './Header.module.scss';
import { HeaderNav } from './HeaderNav';

/**
 * Sticky site header: brand, section nav, theme toggle and contact menu.
 * Server Component; HeaderNav, ThemeToggle and ContactMenu are client islands.
 */
export function Header({ site }: { site: SiteSettings }) {
  const { brand } = site;

  return (
    <Section.Root
      as="header"
      className={styles.root}
      wrapClassName={styles.bar}
    >
      <Link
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

      <HeaderNav
        items={site.navigation.filter(({ id }) => id !== 'contact')}
        shortcuts={site.navigation}
      />

      <ThemeToggle className="mr-2.5" />
      <ContactMenu email={site.email} socialLinks={site.socialLinks} />
    </Section.Root>
  );
}
