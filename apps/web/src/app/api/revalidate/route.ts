import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

interface PrismicWebhookBody {
  secret?: string;
  type?: string;
}

export async function POST(request: Request) {
  const configuredSecret = process.env.PRISMIC_WEBHOOK_SECRET;

  if (!configuredSecret) {
    return NextResponse.json(
      { message: 'Webhook revalidation is not configured.' },
      { status: 503 }
    );
  }

  let body: PrismicWebhookBody;

  try {
    body = (await request.json()) as PrismicWebhookBody;
  } catch {
    return NextResponse.json(
      { message: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  if (body.secret !== configuredSecret) {
    return NextResponse.json(
      { message: 'Invalid webhook secret.' },
      { status: 401 }
    );
  }

  revalidatePath('/', 'layout');
  return NextResponse.json({ revalidated: true, type: body.type ?? null });
}
