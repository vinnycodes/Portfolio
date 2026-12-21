import type { Metadata } from 'next';

import { NotFound } from '@/components/pages/NotFound';

/** Becomes "404 · Vinny Builds" (app/layout.tsx). */
export const metadata: Metadata = { title: '404' };

/** Any address with no page. */
export default function NotFoundRoute() {
  return <NotFound />;
}
