import { Section } from '@/components/layout/Section';
import { WordSwap } from '@/components/ui/WordSwap';
import { MapPinIcon } from '@/components/ui/Icon';
import type { ProfileContent, SiteSettings, Visitor } from '@/types/content';

import { Aura } from './Aura';
import { LocalTime } from './LocalTime';
import { Visitors } from './Visitors';

interface HeroProps {
  profile: ProfileContent;
  site: SiteSettings;
  /** Visits in the last 24 hours, including the current viewer. */
  visitors: readonly Visitor[];
}

/**
 * Opening section (design: .hero): `h1` with a swappable word, lede,
 * location with local time, recent visitors, and the particle aura.
 */
export function Hero({ profile, site, visitors }: HeroProps) {
  const { headline } = profile;

  return (
    <Section.Root
      id="home"
      aria-labelledby="hero-title"
      className="pt-12 pb-6"
      wrapClassName="grid grid-cols-[1.25fr_1fr] items-center gap-14 max-layout:grid-cols-1"
    >
      <div className="relative z-1 animate-rise">
        <h1 id="hero-title" className="prtfo-h1">
          {headline.before} <WordSwap words={headline.words} /> {headline.after}
        </h1>
        <p className="prtfo-description mt-5 max-w-[46ch]">
          {profile.introduction}
        </p>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-ui text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon size={16} className="flex-none text-text" />
            {site.location}
            <LocalTime timeZone={site.timeZone} />
          </span>
          <Visitors visitors={visitors} />
        </div>
      </div>
      <Aura />
    </Section.Root>
  );
}
