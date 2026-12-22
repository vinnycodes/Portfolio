/**
 * Where this site is served. Share previews need absolute URLs, and
 * without this Vercel previews would use their own *.vercel.app address,
 * which is behind Vercel's login, so link cards couldn't load the image.
 */
export const SITE_ORIGIN = 'https://flightstory.vinnybuilds.com';

/** The portfolio page. */
export const HOME_HREF = '/';

/** Reading notes (app/reading). */
export const READING_HREF = '/reading';

/** One book's notes (app/reading/[slug]). */
export function bookHref(slug: string) {
  return `${READING_HREF}/${slug}`;
}

/** StevensNotes on its own page (app/stevensnotes). */
export const STEVENS_NOTES_HREF = '/stevensnotes';

/** A project's or side project's case study (app/work/[slug]). */
export function workHref(slug: string) {
  return `/work/${slug}`;
}

/** Current notes (app/notes). */
export const NOTES_HREF = '/notes';

/** One note (app/notes/[slug]). */
export function noteHref(slug: string) {
  return `${NOTES_HREF}/${slug}`;
}

/** Current inspiration (app/inspiration). */
export const INSPIRATION_HREF = '/inspiration';
