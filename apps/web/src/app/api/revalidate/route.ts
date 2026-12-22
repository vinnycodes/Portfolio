import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

import { PRISMIC_CACHE_TAG } from '@/lib/prismic';

interface PrismicWebhookBody {
  secret?: string;
  type?: string;
}

/**
 * Prismic's webhook on publish and unpublish. Clears every cached Prismic
 * response and page, so the next visit shows the change. One tag for all
 * of it, since every page reads the whole portfolio.
 *
 * @see {@link https://prismic.io/docs/webhooks}
 */
export async function POST(request: Request) {
  const configuredSecret = process.env.PRISMIC_WEBHOOK_SECRET;

  if (!configuredSecret) {
    return NextResponse.json(
      { message: 'Webhook revalidation is not configured.' },
      { status: 503 }
    );
  }

  // `null` or a bare value is valid JSON but has no secret to check.
  const body: unknown = await request.json().catch(() => undefined);
  if (typeof body !== 'object' || body === null) {
    return NextResponse.json(
      { message: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const { secret, type } = body as PrismicWebhookBody;
  if (secret !== configuredSecret) {
    return NextResponse.json(
      { message: 'Invalid webhook secret.' },
      { status: 401 }
    );
  }

  revalidateTag(PRISMIC_CACHE_TAG, { expire: 0 });
  revalidatePath('/', 'layout');
  return NextResponse.json({ revalidated: true, type: type ?? null });
}
