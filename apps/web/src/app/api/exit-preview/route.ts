import { exitPreview } from '@prismicio/next';

/** Ends a Prismic preview; the toolbar calls it when you close one. */
export function GET() {
  return exitPreview();
}
