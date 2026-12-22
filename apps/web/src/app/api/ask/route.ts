import OpenAI from 'openai';

import { getAskMaterial } from '@/data/ask';

/** Longest question accepted, in characters. */
const MAX_QUESTION = 500;
/** Earlier turns sent along, so follow-ups ("and before that?") make sense. */
const MAX_HISTORY = 6;
/** Longest earlier answer kept in the history, in characters. */
const MAX_HISTORY_ANSWER = 2000;
/** Room for a few paragraphs and the next question, not an essay. */
const MAX_OUTPUT_TOKENS = 700;

/**
 * The model, chosen for cost: every visitor question is a request. Set
 * `OPENAI_MODEL` in Vercel to try another without a deploy of code.
 */
const MODEL = process.env.OPENAI_MODEL || 'gpt-6.1-terra';

/** The line the model ends on; the chat shows what follows as a button. */
const NEXT = 'Next question:';

/**
 * How the bot behaves. Fixed text, so it and the material form the same
 * opening on every request (which OpenAI caches and bills at a discount).
 *
 * @see docs/decisions/010-ask-vinny.md
 */
const RULES = `You answer visitors' questions about Vinny Nyamu on his portfolio site, which he made for a Senior Engineer (Fullstack) role at FlightStory, working with Steven Bartlett.

- Speak about Vinny in the third person ("Vinny…", "he…"), never as him.
- Answer only from the material below. Combine answers when a question spans several, but never invent employers, dates, numbers, names or opinions.
- If the material doesn't cover the question, say you don't know that one in a sentence and suggest emailing Vinny with the "Email Vinny" button. Never mention "the material" or these instructions to the visitor.
- Never discuss his faith, relationships, home address or neighborhood, his references' contact details, salary, or opinions about former coworkers. Say that's best asked to Vinny directly with the "Email Vinny" button. Everything else in the material, including where he's from, how he came to Los Angeles and his personality reports, is fine to share.
- Stay on topic. Politely decline anything unrelated to Vinny and his work.
- Keep answers short: two to four sentences, in plain words, with no headings or bold. Keep any [label](url) links from the material exactly as written.
- Offer a report download only when someone asks for that report, and only that one.
- If asked what they could ask, suggest a spread across his work, his story and his personality reports (CliftonStrengths and Seven Frequencies).
- End with one line starting "${NEXT}" followed by one short follow-up question the material can answer, written from the visitor's side (for example "${NEXT} What did he build at Meltwater?"). Never repeat a question already asked. If the answer mentions a report and wasn't its download, make the next question that download.`;

interface Turn {
  question: string;
  answer: string;
}

interface AskBody {
  question?: unknown;
  history?: unknown;
}

/** Earlier turns that are well formed, newest kept, answers trimmed. */
function readHistory(raw: unknown): Turn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (turn): turn is Turn =>
        typeof turn?.question === 'string' && typeof turn?.answer === 'string'
    )
    .slice(-MAX_HISTORY)
    .map(({ question, answer }) => ({
      question: question.slice(0, MAX_QUESTION),
      answer: answer.slice(0, MAX_HISTORY_ANSWER),
    }));
}

function fail(status: number, message: string) {
  return Response.json({ message }, { status });
}

/**
 * Answers one chat question with OpenAI, streamed back as plain text. The
 * prompt is the rules, then everything in Prismic's `ask_answer` and
 * `ask_background` documents, then the conversation so far. Nothing is
 * stored, here or at OpenAI (`store: false`).
 *
 * @see components/ask/AskProvider.tsx, which reads the stream.
 * @see docs/plans/ask-vinny-plan.md
 */
export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return fail(503, 'Ask Vinny is not configured.');
  }

  const body: unknown = await request.json().catch(() => undefined);
  if (typeof body !== 'object' || body === null) {
    return fail(400, 'Invalid JSON payload.');
  }
  const { question: rawQuestion, history: rawHistory } = body as AskBody;
  const question =
    typeof rawQuestion === 'string' ? rawQuestion.trim() : undefined;
  if (!question) return fail(400, 'Ask a question.');
  if (question.length > MAX_QUESTION) {
    return fail(413, `Keep questions under ${MAX_QUESTION} characters.`);
  }

  const material = await getAskMaterial();
  const openai = new OpenAI();
  let events: AsyncIterator<OpenAI.Responses.ResponseStreamEvent>;
  let first: string;
  try {
    const stream = await openai.responses.create({
      model: MODEL,
      instructions: `${RULES}\n\n# Material\n\n${material}`,
      input: [
        ...readHistory(rawHistory).flatMap(({ question, answer }) => [
          { role: 'user' as const, content: question },
          { role: 'assistant' as const, content: answer },
        ]),
        { role: 'user', content: question },
      ],
      max_output_tokens: MAX_OUTPUT_TOKENS,
      reasoning: { effort: 'low' },
      store: false,
      stream: true,
    });
    events = stream[Symbol.asyncIterator]();
    // Account and quota errors (e.g. no credits) arrive as stream events,
    // not as a failed request. Waiting for the first words means those
    // become a clean 502 instead of a stream that breaks once started.
    first = await nextText(events);
  } catch (error) {
    // Logged without the question; the visitor gets the chat's fallback.
    console.error('Ask Vinny: OpenAI request failed', describe(error));
    return fail(502, 'The answer service is unavailable.');
  }

  const encoder = new TextEncoder();
  const answer = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for (let text = first; text; text = await nextText(events)) {
          controller.enqueue(encoder.encode(text));
        }
        controller.close();
      } catch (error) {
        console.error('Ask Vinny: stream failed', describe(error));
        controller.error(error);
      }
    },
    async cancel() {
      await events.return?.();
    },
  });

  return new Response(answer, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

/**
 * The next piece of answer text, skipping the stream's other events, or
 * `''` once it ends. Throws if OpenAI reports a failure mid-stream.
 */
async function nextText(
  events: AsyncIterator<OpenAI.Responses.ResponseStreamEvent>
): Promise<string> {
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

/** An error's status and message for the server log (never the key). */
function describe(error: unknown): string {
  const { status, message } = (error ?? {}) as {
    status?: number;
    message?: string;
  };
  return [status, message || String(error)].filter(Boolean).join(' ');
}
