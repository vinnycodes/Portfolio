import type { SiteSettings } from '@/types/content';

export function Footer({ site }: { site: SiteSettings }) {
  return (
    <footer className="portfolio-footer" id="contact">
      <div className="portfolio-footer__frame">
        <p className="portfolio-footer__eyebrow">Have something in mind?</p>
        <h2>Let’s build something great together.</h2>
        <div className="portfolio-footer__actions">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <ul aria-label="Social links">
            {site.socialLinks.map((link) => (
              <li key={link.href}>
                <a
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
      </div>
    </footer>
  );
}
