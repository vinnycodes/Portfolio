import { Section } from '@/components/layout/Section';
import { MailIcon, socialIcons } from '@/components/ui/Icon';
import { WordSwap } from '@/components/ui/WordSwap';
import type { FaqContent, SiteSettings } from '@/types/content';

import { Faq } from './Faq';

/** Round outlined icon link that lifts and fills on hover (design: .ib). */
const iconLink =
  'inline-grid size-11.5 place-items-center rounded-full border border-border text-text transition-[transform,background-color,color] duration-250 hover:-translate-y-[3px] hover:bg-text hover:text-canvas';

/**
 * Closing contact section rendered as the page `<footer>`: a heading with
 * a swappable word, email and social icon links from `SiteSettings`, then
 * the FAQ.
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
      <h2 id="contact-title" className="prtfo-closing mb-7">
        {before} <WordSwap words={words} /> {after}
      </h2>
      <ul className="flex flex-wrap gap-3" aria-label="Contact links">
        <li>
          <a
            className={iconLink}
            href={`mailto:${site.email}`}
            aria-label="Email"
            title="Email"
          >
            <MailIcon />
          </a>
        </li>
        {site.socialLinks.map((link) => {
          const Icon = socialIcons[link.platform];
          return (
            <li key={link.href}>
              <a
                className={iconLink}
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
      <Faq content={faq} />
    </Section.Root>
  );
}
