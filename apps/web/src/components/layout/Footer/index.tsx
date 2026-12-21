import { Section } from '@/components/layout/Section';
import { socialIcons } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { WordSwap } from '@/components/ui/WordSwap';
import type { FaqContent, SiteSettings } from '@/types/content';

import { EmailLink } from './EmailLink';
import { Faq } from './Faq';
import styles from './Footer.module.scss';
import { ShortcutsToggle } from './ShortcutsToggle';

/**
 * Closing contact section rendered as the page `<footer>`: a heading with
 * a swappable word that rises in on scroll, email and social icon links
 * from `SiteSettings`, the keyboard-shortcuts switch, then the FAQ.
 * It sits outside the design's main column, so its rule spans the full
 * page width.
 */
export function Footer({ site, faq }: { site: SiteSettings; faq: FaqContent }) {
  const { before, words, after } = site.contactHeadline;
  return (
    <Section.Root
      as="footer"
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border pt-20 pb-12"
      wrapClassName=""
    >
      <Reveal className="mb-7">
        <RevealText as="h2" id="contact-title" className="prtfo-closing">
          {before} <WordSwap words={words} /> {after}
        </RevealText>
      </Reveal>
      <div className="flex items-center justify-between">
        <ul className="flex flex-wrap gap-3" aria-label="Contact links">
          <li>
            <EmailLink email={site.email} className={styles.iconLink} />
          </li>
          {site.socialLinks.map((link) => {
            const Icon = socialIcons[link.platform];
            return (
              <li key={link.href}>
                <a
                  className={styles.iconLink}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  aria-label={link.label}
                  title={link.label}
                >
                  <Icon />
                </a>
              </li>
            );
          })}
        </ul>
        <ShortcutsToggle />
      </div>
      <Faq content={faq} />
    </Section.Root>
  );
}
