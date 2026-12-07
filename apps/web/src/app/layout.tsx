import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '../styles/global.css';

export const metadata: Metadata = {
  title: 'Vinny Codes · Frontend Engineer',
  description:
    'Frontend engineering portfolio focused on thoughtful, accessible interfaces.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
