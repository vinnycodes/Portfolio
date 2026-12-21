/** The portfolio page. */
export const HOME_HREF = '/';

/** Reading notes (app/reading). */
export const READING_HREF = '/reading';

/** One book's notes (app/reading/[slug]). */
export function bookHref(slug: string) {
  return `${READING_HREF}/${slug}`;
}

/** A project's or side project's case study (app/work/[slug]). */
export function workHref(slug: string) {
  return `/work/${slug}`;
}
