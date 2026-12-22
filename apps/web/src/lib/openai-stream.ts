import { checkRateLimit } from '@vercel/firewall';
import type OpenAI from 'openai';

/**
 * What Ask Vinny's and StevensNotes' answer routes share: reading OpenAI's
 * streamed answer, the Vercel Firewall check, and safe error logging.
 *
 * @see app/api/ask/route.ts
 * @see app/api/stevens-notes/route.ts
 */

type Events = AsyncIterator<OpenAI.Responses.ResponseStreamEvent>;

/**
 * The next piece of answer text, skipping the stream's other events, or
 * `''` once it ends. Throws if OpenAI reports a failure mid-stream.
 */
export async function nextText(events: Events): Promise<string> {
  for (;;) {
    const { done, value } = await events.next();
    if (done) return '';
    if (value.type === 'response.output_text.delta' && value.delta) {
      return value.delta;
    }
    if (value.type === 'error' || value.type === 'response.failed') {
      throw new Error(`OpenAI stream: ${value.type}`);
    }
  }
}

/**
 * The rest of the answer as a text stream, starting with `first` (already
 * read, so account errors fail the request before anything is sent).
 * `before` goes out ahead of the answer, if given, and `after` is called
 * with the whole answer once it's done, for a last line of its own.
 */
export function textStream(
  events: Events,
  first: string,
  label: string,
  before = '',
  after?: (text: string) => Promise<string>
) {
  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        if (before) controller.enqueue(encoder.encode(before));
        let all = '';
        for (let text = first; text; text = await nextText(events)) {
          all += text;
          controller.enqueue(encoder.encode(text));
        }
        if (after) controller.enqueue(encoder.encode(await after(all)));
        controller.close();
      } catch (error) {
        console.error(`${label}: stream failed`, describe(error));
        controller.error(error);
      }
    },
    async cancel() {
      await events.return?.();
    },
  });
}

/**
 * The site's one Vercel Firewall rate-limit rule (Hobby allows one). Its
 * window and count live in the Firewall dashboard, so they change without
 * a deploy.
 */
const RATE_LIMIT_ID = 'ask-vinny';

/**
 * Whether this visitor is over the limit for `feature`. Every feature shares
 * the one rule but counts separately: the key is the feature and the
 * visitor's IP, so questions to one don't use up the other.
 *
 * Checked only when deployed (it needs Vercel's edge), and it fails open:
 * if the check itself breaks, the question still goes through and the
 * spending cap still holds.
 */
export async function isRateLimited(
  request: Request,
  feature: string,
  label: string
): Promise<boolean> {
  if (!process.env.VERCEL) return false;
  const ip = request.headers.get('x-real-ip');
  try {
    const { rateLimited, error } = await checkRateLimit(RATE_LIMIT_ID, {
      request,
      // Without an IP, the library falls back to its own (shared) key.
      rateLimitKey: ip ? `${feature}:${ip}` : undefined,
      timeout: 1500,
    });
    if (error === 'not-found') {
      console.error(`${label}: Firewall rule ${RATE_LIMIT_ID} is missing`);
    }
    return rateLimited;
  } catch (error) {
    console.error(`${label}: rate limit check failed`, describe(error));
    return false;
  }
}

/** OpenAI's tokens-per-minute limit, as a 429 or an in-stream error. */
export function isOpenAIRateLimit(error: unknown): boolean {
  const { status, message } = (error ?? {}) as {
    status?: number;
    message?: string;
  };
  return status === 429 || /rate limit/i.test(message ?? '');
}

/** An error's status and message for the server log (never the key). */
export function describe(error: unknown): string {
  const { status, message } = (error ?? {}) as {
    status?: number;
    message?: string;
  };
  return [status, message || String(error)].filter(Boolean).join(' ');
}

export function fail(status: number, message: string) {
  return Response.json({ message }, { status });
}
