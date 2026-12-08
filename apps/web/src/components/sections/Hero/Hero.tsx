import { cn } from '@/lib/cn';
import { Section } from '@/components/layout/Section';
import type { ProfileContent, SiteSettings } from '@/types/content';

import styles from './Hero.module.scss';

interface HeroProps {
  profile: ProfileContent;
  site: SiteSettings;
}

/**
 * Opening section of the page: eyebrow, `h1` headline, introduction,
 * location/availability facts, and a decorative monogram orb.
 * Content comes from `ProfileContent` and `SiteSettings`.
 */
export function Hero({ profile, site }: HeroProps) {
  return (
    <Section.Root
      id="home"
      aria-labelledby="hero-title"
      className={styles.root}
      containerClassName={styles.grid}
    >
      <div className="relative z-1">
        <Section.Header>
          <Section.Eyebrow>{profile.eyebrow}</Section.Eyebrow>
          <Section.Title id="hero-title" as="h1" size="display">
            {profile.headline}
          </Section.Title>
          <Section.Lead>{profile.introduction}</Section.Lead>
        </Section.Header>
        <dl
          className={cn(
            styles.facts,
            'prtfo-meta mt-8 flex flex-wrap gap-x-6 gap-y-2 [&>div]:flex [&>div]:items-center'
          )}
        >
          <div>
            <dt className="sr-only">Location</dt>
            <dd>{site.location}</dd>
          </div>
          <div>
            <dt className="sr-only">Availability</dt>
            <dd>{site.availability}</dd>
          </div>
        </dl>
      </div>

      <div
        className={cn(styles.orb, 'font-display text-monogram italic')}
        aria-hidden="true"
      >
        V
      </div>
    </Section.Root>
  );
}
