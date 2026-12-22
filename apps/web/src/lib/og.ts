import type { ImageResponseOptions } from 'next/server';

/**
 * Shared by the share images (app/og): their size, the site's colors as
 * plain values, the fonts, and the cards pages name in their metadata.
 *
 * The images are drawn by `ImageResponse`, which reads only inline styles
 * and TTF or OTF fonts, so they can't use Tailwind, the SCSS tokens or the
 * fonts `next/font` serves. The colors below copy tailwind.css.
 */

/** The size every link card expects. */
export const OG_SIZE = { width: 1200, height: 630 };

/*
 * The images are plain routes named in metadata, not opengraph-image
 * files: on Vercel previews Next points those files at the deployment's
 * own *.vercel.app address, which is behind Vercel's login, so link cards
 * couldn't load them. Named here, they resolve against `metadataBase`.
 */

/** The hero card (app/og/route.tsx): every page but StevensNotes. */
export const HERO_CARD = {
  url: '/og',
  ...OG_SIZE,
  alt: 'I turn ideas into products. Vinny Nyamu, for the Senior Engineer (Fullstack) role at FlightStory.',
};

/** StevensNotes' own card (app/og/stevensnotes/route.tsx). */
export const STEVENS_NOTES_CARD = {
  url: '/og/stevensnotes',
  ...OG_SIZE,
  alt: 'StevensNotes: what are you stuck on? A concept by Vinny Nyamu.',
};

export const OG_COLORS = {
  canvas: '#f5f3ef',
  ink: '#15141b',
  muted: '#5e5b68',
  violet: '#7c5cff',
  pink: '#ff5fa2',
  amber: '#ffb347',
  cyan: '#3de0ff',
  fsViolet: '#5a37ff',
  fsOrange: '#ffa62b',
  fsPink: '#ff3d7f',
} as const;

type Font = NonNullable<ImageResponseOptions['fonts']>[number];

const FONTS: readonly {
  name: string;
  query: string;
  weight: Font['weight'];
}[] = [
  { name: 'Inter Tight', query: 'Inter+Tight:wght@800', weight: 800 },
  { name: 'Inter Tight', query: 'Inter+Tight:wght@500', weight: 500 },
  { name: 'Instrument Serif', query: 'Instrument+Serif', weight: 400 },
  { name: 'Anton', query: 'Anton', weight: 400 },
];

/**
 * One face from Google Fonts as TTF. Asked without a browser's user agent,
 * Google answers with TrueType, which `ImageResponse` can read.
 */
async function googleFont(query: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${query}`
  ).then((response) => response.text());
  const url = /src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/.exec(
    css
  )?.[1];
  if (!url) throw new Error(`No TTF for ${query}`);
  return fetch(url).then((response) => response.arrayBuffer());
}

/**
 * The site's faces for the share images. A face that fails to load is
 * left out, and that text falls back to the default font rather than the
 * image failing. Images render once and are cached, so this runs rarely.
 */
export async function ogFonts(): Promise<Font[]> {
  const loaded = await Promise.allSettled(
    FONTS.map(({ query }) => googleFont(query))
  );
  return FONTS.flatMap(({ name, weight }, i) => {
    const result = loaded[i]!;
    return result.status === 'fulfilled'
      ? [{ name, weight, style: 'normal' as const, data: result.value }]
      : [];
  });
}

/** Small dots in the brand colors, like the hero's particles. */
export const OG_DOTS = Array.from({ length: 46 }, (_, i) => {
  const colors = [
    OG_COLORS.violet,
    OG_COLORS.pink,
    OG_COLORS.amber,
    OG_COLORS.cyan,
  ];
  // Spread deterministically, so the image is the same every time.
  return {
    left: 640 + ((i * 137) % 540),
    top: 24 + ((i * 89) % 580),
    size: 4 + (i % 4) * 2,
    color: colors[i % colors.length]!,
  };
});
