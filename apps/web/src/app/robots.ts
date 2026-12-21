import type { MetadataRoute } from 'next';

/**
 * Lets crawlers in, so they can read the noindex the pages send (a
 * disallowed page can still be listed, without its noindex being seen).
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/' }] };
}
