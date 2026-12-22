import { ImageResponse } from 'next/og';

import { getPortfolioContent } from '@/data/portfolio';
import { OG_COLORS, OG_DOTS, OG_SIZE, ogFonts } from '@/lib/og';
import type { FlightStoryTarget } from '@/types/content';

/** Built once, and again when a Prismic publish clears the cache. */
export const dynamic = 'force-static';

/** Each hero card's place and look, as on the page (FlightHero.module.scss). */
const CARDS: Record<
  FlightStoryTarget,
  { left: number; top: number; turn: number; bg: string; color: string }
> = {
  about: {
    left: 700,
    top: 56,
    turn: -6,
    bg: OG_COLORS.ink,
    color: OG_COLORS.amber,
  },
  brief: { left: 930, top: 96, turn: 5, bg: OG_COLORS.fsViolet, color: '#fff' },
  work: { left: 716, top: 300, turn: 4, bg: OG_COLORS.fsPink, color: '#fff' },
  play: {
    left: 944,
    top: 336,
    turn: -4,
    bg: OG_COLORS.fsOrange,
    color: OG_COLORS.ink,
  },
};

/** The portrait as a small PNG; the image renderer can't read AVIF or WebP. */
function portraitUrl(src: string) {
  const url = new URL(src);
  url.searchParams.set('auto', 'compress');
  url.searchParams.set('fm', 'png');
  url.searchParams.set('w', '360');
  return url.toString();
}

/**
 * The link card image (/og) for the FlightStory page and every page but
 * StevensNotes, named in their metadata as `HERO_CARD` (lib/og.ts):
 * the hero's stacked headline, its four cards and who it's for. The words
 * come from the hero in Prismic, so the card changes when the hero does.
 * Inline styles only: `ImageResponse` doesn't read classes (see lib/og.ts).
 */
export async function GET() {
  const [{ flightStory, profile }, fonts] = await Promise.all([
    getPortfolioContent(),
    ogFonts(),
  ]);
  const { hero } = flightStory;
  const line = { fontSize: 112, lineHeight: 0.9, letterSpacing: -3 };

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        position: 'relative',
        background: OG_COLORS.canvas,
        color: OG_COLORS.ink,
        fontFamily: 'Inter Tight',
        fontWeight: 800,
      }}
    >
      {OG_DOTS.map((dot, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            borderRadius: dot.size,
            background: dot.color,
            opacity: 0.7,
          }}
        />
      ))}

      {hero.cards.map((card) => {
        const place = CARDS[card.target];
        return (
          <div
            key={card.target}
            style={{
              position: 'absolute',
              left: place.left,
              top: place.top,
              width: 200,
              height: 200,
              display: 'flex',
              flexDirection: 'column',
              padding: 16,
              overflow: 'hidden',
              background: place.bg,
              color: place.color,
              transform: `rotate(${place.turn}deg)`,
              boxShadow: '0 24px 40px -20px rgba(21, 20, 27, 0.45)',
            }}
          >
            {/* Briefs repeats its label down the card, as on the page. */}
            {(card.target === 'brief' ? [0, 1, 2, 3] : [0]).map((i) => (
              <div
                key={i}
                style={{
                  fontSize: 40,
                  lineHeight: 0.92,
                  marginLeft: i % 2 ? 26 : 0,
                }}
              >
                {card.label}
              </div>
            ))}
            {card.target === 'about' && profile.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain img, not next/image
              <img
                src={portraitUrl(profile.portrait.src)}
                alt=""
                width={168}
                height={168}
                style={{ position: 'absolute', left: 16, bottom: -12 }}
              />
            ) : null}
          </div>
        );
      })}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          left: 64,
          top: 56,
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 1, marginBottom: 10 }}>
          {hero.kicker}
        </div>
        {hero.lines.map((text, i) => (
          <div key={text} style={{ ...line, marginLeft: i ? 84 : 0 }}>
            {text}
          </div>
        ))}
        <div
          style={{
            ...line,
            backgroundImage: `linear-gradient(90deg, ${OG_COLORS.violet}, ${OG_COLORS.pink} 60%, ${OG_COLORS.amber})`,
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {hero.lastWords[0]}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          left: 64,
          bottom: 52,
        }}
      >
        <div
          style={{
            fontFamily: 'Instrument Serif',
            fontWeight: 400,
            fontSize: 46,
            lineHeight: 1.1,
          }}
        >
          Vinny Nyamu, for FlightStory
        </div>
        <div
          style={{
            fontWeight: 500,
            fontSize: 24,
            color: OG_COLORS.muted,
            marginTop: 8,
          }}
        >
          Senior Engineer (Fullstack) · flightstory.vinnybuilds.com
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts }
  );
}
