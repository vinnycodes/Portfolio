import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { fontVariables } from '../styles/fonts';
import '../styles/tailwind.css';
import '../styles/global.scss';

export const metadata: Metadata = {
  title: 'Vinny Codes · Frontend Engineer',
  description:
    'Frontend engineering portfolio focused on thoughtful, accessible interfaces.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  // data-theme is set before hydration by themeInitScript (app/rebuild),
  // so React must not warn about the attribute differing.
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
