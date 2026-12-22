import { buttonClasses } from '@/components/ui/Button';
import { MapPinIcon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { WordSwap } from '@/components/ui/WordSwap';
import { cn } from '@/lib/cn';
import type {
  FlightStoryHero,
  FlightStoryTarget,
  HeroButton,
  HeroCard,
  ProfileContent,
  SiteSettings,
} from '@/types/content';

import { LocalTime } from '../Hero/LocalTime';
import { HighlightArt } from '../Work/HighlightArt';
import styles from './FlightHero.module.scss';
import { LastWord } from './LastWord';
import { Stage } from './Stage';

/** Where each card goes, and how it's named for screen readers. */
const TARGETS: Record<FlightStoryTarget, { href: string; name: string }> = {
  about: { href: '#about', name: 'my story' },
  brief: { href: '#brief', name: 'the Monday brief' },
  work: { href: '#work', name: 'my work' },
  play: { href: '#play', name: 'what we could build next' },
};

/** The card's big label type (design: .fc b). */
const LABEL = 'text-[length:calc(var(--z)*0.19)] leading-[0.92] font-bold';

/** One drifting card (design: .fc .f1–.f4); its look follows its target. */
function Card({
  card,
  portrait,
}: {
  card: HeroCard;
  portrait?: ProfileContent['portrait'];
}) {
  const { href, name } = TARGETS[card.target];
  const label = <b className={cn(styles.label, LABEL)}>{card.label}</b>;
  return (
    <a
      href={href}
      aria-label={`Go to ${name}`}
      className={styles.card}
      data-target={card.target}
    >
      <span>
        {card.target === 'brief' ? (
          <>
            {label}
            {[1, 2, 3].map((i) => (
              <b key={i} aria-hidden className={cn(styles.label, LABEL)}>
                {card.label}
              </b>
            ))}
            {card.caption ? (
              <em className="mt-auto bg-white px-[0.7em] py-[0.6em] not-italic text-ink max-layout:hidden">
                {card.caption}
              </em>
            ) : null}
          </>
        ) : null}
        {card.target === 'about' ? (
          <>
            {label}
            {portrait ? (
              // eslint-disable-next-line @next/next/no-img-element -- decorative, sized by the card
              <img
                src={portrait.src}
                alt=""
                className="absolute bottom-0 left-[8%] w-[84%]"
              />
            ) : null}
          </>
        ) : null}
        {card.target === 'work' ? (
          <>
            {label}
            <span className={styles.art}>
              <HighlightArt scene="connected" />
            </span>
          </>
        ) : null}
        {card.target === 'play' ? (
          <>
            <span className={styles.art}>
              <HighlightArt scene="monorepo" />
            </span>
            {label}
          </>
        ) : null}
      </span>
    </a>
  );
}

/**
 * A hero call to action. Section anchors stay plain links, so the jump
 * glides by the page's `scroll-behavior` (styles/global.scss); a link the
 * editor set to open in a new tab gets `noopener` with it.
 *
 * @see data/flightstory.ts for {@link HeroButton}'s fallbacks.
 */
function HeroLink({
  button,
  className,
}: {
  button: HeroButton;
  className: string;
}) {
  return (
    <a
      href={button.href}
      className={className}
      {...(button.newTab
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
    >
      {button.label}
    </a>
  );
}

interface FlightHeroProps {
  hero: FlightStoryHero;
  profile: ProfileContent;
  site: SiteSettings;
}

/**
 * The FlightStory hero (design: .hero .stage4, .hb): the headline set as
 * giant staggered type with a last word that changes on click, four cards
 * drifting behind it that jump to sections, then who I am, the lede, two
 * calls to action and where I am.
 *
 * The headline's words start as particles ({@link Stage}), which stream
 * to the right edge as the visitor scrolls. The text under it plays on
 * load as in the main hero: the sentence rises word by word, then the
 * lede, buttons and location fade up.
 */
export function FlightHero({ hero, profile, site }: FlightHeroProps) {
  const { headline } = profile;
  const [first, ...rest] = hero.lines;

  return (
    <section id="home" aria-labelledby="hero-title" className={styles.hero}>
      <Stage>
        <h1
          id="hero-title"
          aria-label={[hero.kicker, ...hero.lines, hero.lastWords[0]].join(' ')}
          className={cn(
            styles.title,
            'font-sans text-[length:var(--z)] leading-[0.88] font-extrabold'
          )}
        >
          <small
            className={cn(
              styles.kicker,
              'text-[0.25em] leading-none font-bold max-layout:text-[0.34em]'
            )}
          >
            {hero.kicker}
          </small>
          {first ? (
            <span className={styles.line}>
              <i data-atom className={cn(styles.atom, 'not-italic')}>
                {first}
              </i>
            </span>
          ) : null}
          {rest.map((line) => (
            <span key={line} className={cn(styles.line, styles.indent)}>
              <i data-atom className={cn(styles.atom, 'not-italic')}>
                {line}
              </i>
            </span>
          ))}
          <span className={cn(styles.line, styles.last)}>
            <LastWord words={hero.lastWords} />
          </span>
        </h1>
        {hero.cards.map((card) => (
          <Card key={card.target} card={card} portrait={profile.portrait} />
        ))}
      </Stage>
      <Reveal trigger="load" className={styles.below}>
        <RevealText
          as="p"
          base={2}
          step={1.2}
          className="font-display text-[clamp(1.625rem,3vw,2.5rem)]/[1.1] tracking-[-0.01em]"
        >
          {headline.before} <WordSwap words={headline.words} /> {headline.after}
        </RevealText>
        <div>
          <p data-reveal-block="6" className="prtfo-description mt-1">
            {profile.introduction}
          </p>
          <div data-reveal-block="7" className="mt-5 flex flex-wrap gap-2.5">
            <HeroLink
              button={hero.primary}
              className={buttonClasses('solid')}
            />
            <HeroLink
              button={hero.secondary}
              className={buttonClasses('pill', 'min-h-11 px-5')}
            />
          </div>
          <p
            data-reveal-block="8"
            className="mt-5 inline-flex items-center gap-1.5 text-ui text-text-muted"
          >
            <MapPinIcon size={16} className="flex-none text-text" />
            {hero.location || site.location}
            <LocalTime timeZone={site.timeZone} />
          </p>
        </div>
      </Reveal>
    </section>
  );
}
