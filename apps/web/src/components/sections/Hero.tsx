import type { ProfileContent, SiteSettings } from '@/types/content';

interface HeroProps {
  profile: ProfileContent;
  site: SiteSettings;
}

export function Hero({ profile, site }: HeroProps) {
  return (
    <section className="portfolio-hero" id="home" aria-labelledby="hero-title">
      <div className="portfolio-hero__content">
        <p className="portfolio-hero__eyebrow">{profile.eyebrow}</p>
        <h1 id="hero-title">{profile.headline}</h1>
        <p className="portfolio-hero__introduction">{profile.introduction}</p>
        <dl className="portfolio-hero__details">
          <div>
            <dt className="visually-hidden">Location</dt>
            <dd>{site.location}</dd>
          </div>
          <div>
            <dt className="visually-hidden">Availability</dt>
            <dd>{site.availability}</dd>
          </div>
        </dl>
      </div>

      <div className="portfolio-hero__visual" aria-hidden="true">
        <span>V</span>
      </div>
    </section>
  );
}
