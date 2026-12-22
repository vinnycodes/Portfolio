import Link from 'next/link';

import { Section } from '@/components/layout/Section';
import { ContactMenu } from '@/components/ui/ContactMenu';
import { Reveal } from '@/components/ui/Reveal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/cn';
import type { SiteSettings } from '@/types/content';

import styles from './Header.module.scss';
import { HeaderNav } from './HeaderNav';
import { MobileMenu } from './MobileMenu';

/**
 * Sticky site header: brand, section nav, theme toggle and contact menu.
 * On load the nav items drop in one after another, followed by the logo,
 * theme toggle and contact button.
 * Below the layout breakpoint there's no room for all of it, so
 * {@link MobileMenu} holds everything but the logo. Between that and the
 * wide breakpoint the row is still too long, so the brand suffix and the
 * `wideOnly` nav items (Role, Lab) drop out. Links to sections not on
 * the page are already filtered out (data/portfolio.ts).
 * Server Component; HeaderNav, MobileMenu, ThemeToggle and ContactMenu are
 * client islands.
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
          className={cn(
            'text-xl font-semibold tracking-[-0.02em] max-compact:text-body',
            styles.brand
          )}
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
          {brand.suffix ? (
            <span className="ml-0.5 text-ui font-normal tracking-normal whitespace-nowrap text-text-muted max-wide:hidden">
              {brand.suffix}
            </span>
          ) : null}
        </Link>

        <HeaderNav items={navItems} shortcuts={site.navigation} />

        <div data-reveal-block={after + 1} className="mr-2.5 max-layout:hidden">
          <ThemeToggle />
        </div>
        <div data-reveal-block={after + 2} className="max-layout:hidden">
          <ContactMenu
            label={site.contactLabel}
            email={site.email}
            socialLinks={site.socialLinks}
          />
        </div>
        <div data-reveal-block={after + 1} className="layout:hidden">
          <MobileMenu items={navItems} site={site} />
        </div>
      </Reveal>
    </Section.Root>
  );
}
