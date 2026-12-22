import { describe, isRateLimited } from '@/lib/openai-stream';
import { recordEvent } from '@/lib/stevens-notes/record';

/** Its own count under the site's rate-limit rule. */
const RATE_LIMIT_KEY = 'stevens-notes-opened';
const LABEL = 'StevensNotes';

/**
 * Counts an episode opened from a StevensNotes answer: one row in
 * `events`, with nothing about the visitor or which episode. Sent with
 * `navigator.sendBeacon`, so the reply doesn't matter.
 *
 * @see lib/stevens-notes/record.ts
 */
export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) return new Response(null, { status: 204 });
  if (await isRateLimited(request, RATE_LIMIT_KEY, LABEL)) {
    return new Response(null, { status: 429 });
  }
  try {
    await recordEvent('opened episode');
  } catch (error) {
    console.error(
      `${LABEL}: counting an opened episode failed`,
      describe(error)
    );
  }
  return new Response(null, { status: 204 });
}
