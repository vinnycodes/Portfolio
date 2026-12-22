import { redirectToPreviewURL } from '@prismicio/next';
import type { NextRequest } from 'next/server';

import { createClient } from '@/lib/prismic';

/**
 * Starts a Prismic preview: turns on draft mode and redirects to the
 * previewed document's page (routes in prismic.config.json).
 *
 * @see {@link https://prismic.io/docs/previews}
 */
export async function GET(request: NextRequest) {
  return redirectToPreviewURL({ client: createClient(), request });
}
