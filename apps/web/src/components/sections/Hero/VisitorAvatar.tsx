import type { ReactNode } from 'react';

import type { Visitor, VisitorSource } from '@/types/content';

/** Letter marks share one font so they render alike everywhere. */
const letter = {
  fontFamily: 'Arial, sans-serif',
  fontWeight: 700,
  textAnchor: 'middle',
} as const;

/** Service marks (design: IC), drawn in a 24-unit box. */
const marks: Record<VisitorSource, ReactNode> = {
  grok: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="7" />
      <path d="M6 19L18 5" />
    </g>
  ),
  facebook: (
    <>
      <circle cx="12" cy="12" r="10.5" fill="#1877f2" />
      <path
        d="M13.2 20v-6.8h2.2l.4-2.7h-2.6V8.8c0-.8.3-1.3 1.4-1.3h1.3V5.1c-.2 0-1-.1-2-.1-2.1 0-3.4 1.2-3.4 3.5v2h-2.2v2.7h2.2V20z"
        fill="#fff"
      />
    </>
  ),
  meta: (
    <path
      d="M12 12c-1.8-2.8-3.2-4.5-5-4.5-2 0-3.5 2-3.5 4.5s1.5 4.5 3.5 4.5c1.8 0 3.2-1.7 5-4.5s3.2-4.5 5-4.5c2 0 3.5 2 3.5 4.5s-1.5 4.5-3.5 4.5c-1.8 0-3.2-1.7-5-4.5z"
      fill="none"
      stroke="#0866ff"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
  ),
  slack: (
    <>
      <rect x="8.5" y="3" width="3" height="9" rx="1.5" fill="#36c5f0" />
      <rect x="12" y="8.5" width="9" height="3" rx="1.5" fill="#2eb67d" />
      <rect x="12.5" y="12" width="3" height="9" rx="1.5" fill="#ecb22e" />
      <rect x="3" y="12.5" width="9" height="3" rx="1.5" fill="#e01e5a" />
    </>
  ),
  chatgpt: (
    <>
      <circle cx="12" cy="12" r="10.5" fill="#10a37f" />
      <g fill="none" stroke="#fff" strokeWidth="1.3">
        <rect x="9" y="4.5" width="6" height="15" rx="3" />
        <rect
          x="9"
          y="4.5"
          width="6"
          height="15"
          rx="3"
          transform="rotate(60 12 12)"
        />
        <rect
          x="9"
          y="4.5"
          width="6"
          height="15"
          rx="3"
          transform="rotate(120 12 12)"
        />
      </g>
    </>
  ),
  claude: (
    <path
      d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"
      fill="none"
      stroke="#d97757"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  ),
  google: (
    <text x="12" y="17.5" fontSize="17" fill="#4285f4" {...letter}>
      G
    </text>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#0a66c2" />
      <text x="12" y="16.5" fontSize="10" fill="#fff" {...letter}>
        in
      </text>
    </>
  ),
  x: (
    <text x="12" y="18" fontSize="17" fill="currentColor" {...letter}>
      X
    </text>
  ),
  hn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#ff6600" />
      <text x="12" y="17" fontSize="12" fill="#fff" {...letter}>
        Y
      </text>
    </>
  ),
};

/** Robot head for crawlers with no known mark (design: IC.bot). */
const bot = (
  <g
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="8" width="14" height="10" rx="3" />
    <path d="M12 8V5M10 12v1M14 12v1" />
    <circle cx="12" cy="4.2" r=".9" fill="currentColor" />
  </g>
);

/** Face features (design: FACES); stroked in the face's line style. */
const faces: ReactNode[] = [
  <>
    <circle cx="8.5" cy="10.5" r="1.1" fill="currentColor" />
    <circle cx="15.5" cy="10.5" r="1.1" fill="currentColor" />
    <path d="M8 15c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4" />
  </>,
  <>
    <path d="M7.2 10.5h2.6" />
    <circle cx="15.5" cy="10.5" r="1.1" fill="currentColor" />
    <path d="M8 15c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4" />
  </>,
  <>
    <path d="M7 11.5c.5-1.5 2.5-1.5 3 0M14 11.5c.5-1.5 2.5-1.5 3 0" />
    <path
      d="M8 14.5c1 2.5 2.5 3.5 4 3.5s3-1 4-3.5z"
      fill="currentColor"
      fillOpacity=".15"
    />
  </>,
  <>
    <circle cx="8.5" cy="10.5" r="1.8" />
    <circle cx="15.5" cy="10.5" r="1.8" />
    <circle cx="12" cy="16.5" r="1.4" />
  </>,
  <>
    <rect x="5.5" y="9" width="5.5" height="3.6" rx="1.2" fill="currentColor" />
    <rect x="13" y="9" width="5.5" height="3.6" rx="1.2" fill="currentColor" />
    <path d="M11 10.5h2" />
    <path d="M8.5 15.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8" />
  </>,
  <>
    <circle cx="8.5" cy="11.5" r="1.1" fill="currentColor" />
    <circle cx="15.5" cy="11.5" r="1.1" fill="currentColor" />
    <path d="M8.5 16c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" />
    <path d="M8 6.5c.5-2 2-3 3-2.2.8-1.2 2.8-1.2 3.2.4 1.5-.2 2 1.2 1.5 2.2" />
  </>,
  <>
    <path d="M5.5 9V4.5l4 2.5M18.5 9V4.5L14.5 7" />
    <circle cx="9" cy="11.5" r="1.1" fill="currentColor" />
    <circle cx="15" cy="11.5" r="1.1" fill="currentColor" />
    <path d="M9.5 15.5c1 1 2 1 2.5 0 .5 1 1.5 1 2.5 0" />
  </>,
  <>
    <path d="M7 11h3M14 11h3" />
    <circle cx="12" cy="16" r="1" />
    <path d="M17.5 5.5h3l-3 3h3" />
  </>,
];

/**
 * Avatar drawing for one viewer (design: IC and face()). A known service
 * shows its mark; other bots a robot head; people one of eight faces on a
 * pastel disc, both picked from `avatarSeed`. Decorative: the avatar's
 * label carries the meaning. Line work uses `currentColor` (muted text).
 *
 * @see components/sections/Hero/Visitors.tsx — the row that frames it
 */
export function VisitorAvatar({
  kind,
  source,
  avatarSeed,
}: Pick<Visitor, 'kind' | 'source' | 'avatarSeed'>) {
  if (source || kind === 'bot') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {source ? marks[source] : bot}
      </svg>
    );
  }

  const hue = (avatarSeed * 37) % 360;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ background: `hsl(${hue} 85% 72% / 0.35)` }}
    >
      {faces[avatarSeed % faces.length]}
    </svg>
  );
}
