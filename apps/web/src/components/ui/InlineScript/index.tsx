'use client';

/**
 * Inline script that runs while the HTML is parsed, before first paint
 * (Next.js guide: preventing flash before hydration). It renders as
 * runnable JavaScript on the server and as inert text in the browser, so
 * React never warns about rendering a `<script>` on the client.
 *
 * Only pass constant code you wrote: it is inserted as raw HTML.
 *
 * @param html - Script source.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
