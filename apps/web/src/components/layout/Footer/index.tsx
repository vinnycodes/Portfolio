import { Section } from '@/components/layout/Section';
import type { SiteSettings } from '@/types/content';

/**
 * Closing contact section rendered as the page `<footer>`: statement,
 * email link and social links from `SiteSettings`. It sits outside the
 * design's main column, so its rule spans the full page width.
 */
export function Footer({ site }: { site: SiteSettings }) {
  return (
    <Section.Root
      as="footer"
      id="contact"
      className="border-t border-border pt-(--section-space) pb-8"
      wrapClassName=""
    >
      <Section.Header>
        <Section.Eyebrow>Have something in mind?</Section.Eyebrow>
        <Section.Title size="display" className="max-w-[12ch]">
          Let’s build something great together.
        </Section.Title>
      </Section.Header>
      <div className="mt-[clamp(2rem,6vw,4rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border pt-6">
        <a
          className="font-semibold underline-offset-4"
          href={`mailto:${site.email}`}
        >
          {site.email}
        </a>
        <ul
          className="flex flex-wrap gap-4 text-text-muted"
          aria-label="Social links"
        >
          {site.socialLinks.map((link) => (
            <li key={link.href}>
              <a
                className="transition-colors duration-200 ease-standard hover:text-text"
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section.Root>
  );
}
