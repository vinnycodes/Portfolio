import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// Global styles first: tailwind.css declares the cascade layer order, and
// the first stylesheet to name a layer fixes it. A component imported
// above them would put its module's `components` layer below the reset.
import '../styles/tailwind.css';
import '../styles/global.scss';
import { fontVariables } from '../styles/fonts';

import { PrismicPreview } from '@prismicio/next';

import { Cursor } from '@/components/ui/Cursor';
import { InlineScript } from '@/components/ui/InlineScript';
import { repositoryName } from '@/lib/prismic';
import { revealInitScript } from '@/lib/reveal';
import { shortcutsInitScript } from '@/lib/shortcuts';
import { themeInitScript } from '@/lib/theme';

export const metadata: Metadata = {
  // Other pages give their own name, e.g. "VinnyBuilds · Vinny Builds".
  title: { default: 'Vinny Builds', template: '%s · Vinny Builds' },
  description:
    'Portfolio of Vinny Nyamu, a Los Angeles software engineer who recently led software implementation on Meltwater’s global marketing team. Selected work, side projects, and an AI FAQ about his background.',
  // Kept out of search results until the content is real; next.config.ts
  // sends the same as a header.
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    noimageindex: true,
  },
};

/**
 * Shared by every page: fonts and global styles, the scripts that must run
 * before first paint, and the custom cursor. The portfolio page's header
 * and footer are in (site)/layout.tsx; case-study pages have their own.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  // data-theme is set before hydration by themeInitScript, so React must
  // not warn about the attribute differing.
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        {/* Runs before the page paints so the saved theme never flashes
            and reveal targets start hidden instead of jumping. */}
        <InlineScript
          html={themeInitScript + revealInitScript + shortcutsInitScript}
        />
        {children}
        <Cursor />
        {/* Prismic's toolbar; refreshes the page while previewing drafts. */}
        <PrismicPreview repositoryName={repositoryName} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
