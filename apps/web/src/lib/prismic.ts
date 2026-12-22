import * as prismic from '@prismicio/client';
import { enableAutoPreviews } from '@prismicio/next';

import prismicConfig from '../../prismic.config.json';

/**
 * The Prismic repository the site reads from. An environment variable can
 * point it at a Prismic environment (a copy of the repository) instead.
 *
 * @see {@link https://prismic.io/docs/nextjs}
 */
export const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || prismicConfig.repositoryName;

/** Cache tag on every Prismic request; api/revalidate clears it on publish. */
export const PRISMIC_CACHE_TAG = 'prismic';

/**
 * A Prismic client for server components. Responses are cached until a
 * publish clears {@link PRISMIC_CACHE_TAG}, and drafts show during a
 * preview session (api/preview).
 */
export function createClient(config: prismic.ClientConfig = {}) {
  const client = prismic.createClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    routes: prismicConfig.routes as prismic.Route[],
    fetchOptions:
      process.env.NODE_ENV === 'production'
        ? { cache: 'force-cache', next: { tags: [PRISMIC_CACHE_TAG] } }
        : { next: { revalidate: 5 } },
    ...config,
  });

  enableAutoPreviews({ client });
  return client;
}
