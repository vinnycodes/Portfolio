/**
 * Where the rebuild lives. Becomes `''` when it replaces the live site
 * (the folder app/rebuild moves with it).
 */
const BASE = '/rebuild';

/** The portfolio page. */
export const HOME_HREF = BASE || '/';

/** Reading notes (app/rebuild/reading). */
export const READING_HREF = `${BASE}/reading`;

/** A project's or side project's case study (app/rebuild/work/[slug]). */
export function workHref(slug: string) {
  return `${BASE}/work/${slug}`;
}
