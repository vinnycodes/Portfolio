import { Section } from '@/components/layout/Section';
import { WordSwap } from '@/components/ui/WordSwap';
import { MapPinIcon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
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
 * revealed on load (h1 word by word, then the rest),
 * location with local time, the live viewers row, and the particle aura.
 */
export function Hero({ profile, site, visitors }: HeroProps) {
  const { headline } = profile;

  return (
    <Section.Root
      id="home"
      aria-labelledby="hero-title"
      className="pt-16 pb-6 max-layout:pt-12"
      wrapClassName="grid grid-cols-[1.25fr_1fr] items-center gap-14 max-layout:grid-cols-1"
    >
      <Reveal trigger="load" className="relative z-1">
        <RevealText
          as="h1"
          id="hero-title"
          className="prtfo-h1"
          base={2}
          step={1.2}
        >
          {headline.before} <WordSwap words={headline.words} /> {headline.after}
        </RevealText>
        <p
          data-reveal-block="6"
          className="prtfo-description mt-5 max-w-[46ch]"
        >
          {profile.introduction}
        </p>
        <div
          data-reveal-block="8"
          className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-ui text-text-muted"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon size={16} className="flex-none text-text" />
            {site.location}
            <LocalTime timeZone={site.timeZone} />
          </span>
          <Visitors visitors={visitors} />
        </div>
      </Reveal>
      <Aura />
    </Section.Root>
  );
}
