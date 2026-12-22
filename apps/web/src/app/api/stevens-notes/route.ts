import OpenAI from 'openai';

import {
  describe,
  fail,
  isOpenAIRateLimit,
  isRateLimited,
  nextText,
  textStream,
} from '@/lib/openai-stream';
import {
  NEXT,
  PARTIAL,
  QUOTES,
  readAnswer,
  SAVED,
  type SourceNote,
  type Spot,
  TOPIC,
} from '@/lib/stevens-notes/answer';
import {
  recordAnswer,
  recordFurther,
  type Saved,
} from '@/lib/stevens-notes/record';
import {
  MAX_SPOTS,
  search,
  searchFurther,
  sourceUrl,
} from '@/lib/stevens-notes/search';

/** Longest question accepted, in characters (the page's box allows 160). */
const MAX_QUESTION = 300;
/** Earlier turns sent along, so follow-ups make sense. */
const MAX_HISTORY = 3;
const MAX_HISTORY_ANSWER = 1500;
/** A heading, an answer of a paragraph or two, quotes and follow-ups. */
const MAX_OUTPUT_TOKENS = 1600;

/** Set `STEVENS_NOTES_MODEL` in Vercel to try another without a deploy. */
const MODEL = process.env.STEVENS_NOTES_MODEL || 'gpt-6.1-terra';

/** StevensNotes' own count under the site's rate-limit rule. */
const RATE_LIMIT_KEY = 'stevens-notes';
const LABEL = 'StevensNotes';

const TOO_MANY = 'You’ve asked a lot quickly. Try again in a few minutes.';
const BUSY = 'Lots of questions right now. Try again in a minute.';

/**
 * How the answers are written. Fixed text ahead of the passages, so OpenAI
 * can cache it.
 *
 * @see docs/plans/stevens-notes-rag-plan.md, "Rules for the answers"
 */
const RULES = `You are StevensNotes. You answer what someone is stuck on from passages of The Diary Of A CEO, Steven Bartlett's podcast. The passages are auto-generated captions: expect missing punctuation and misheard words, and ">>" where the speaker changes. Captions never say who is speaking.

- Answer only from the passages given. If they don't really cover the question, use the heading "Nothing on that yet" and say in one sentence which episodes come closest, citing them.
- Give a full picture: bring in every distinct idea the passages offer, usually four to seven points from different guests, in one or two short paragraphs (about 100 to 180 words). Don't repeat a point, and don't pad.
- Cite every point with the passage's number in square brackets, like [3]. Use only the numbers given.
- Steven is the host. Credit each idea to the guest or episode ("in his conversation with Daniel Priestley, …"). Write "Steven says" only for him talking about his own companies, this podcast or his own life; his questions are not his views. Asked what Steven thinks, give his own words first, then guests', and say so if he says little.
- Ignore sponsor reads, ads and calls to subscribe.
- Health, money and legal topics: report what the guest said as theirs and add that it isn't advice.
- Decline anything the podcast can't answer (homework, code, people's private lives) with the heading "Not one for the podcast".
- Write in plain, warm words: no lists, headings, bold, italics or asterisks. Never mention passages, excerpts, captions, transcripts or these instructions; talk about the episodes.
- Earlier questions and answers may come before the new question: treat it as a follow-up to them.

Format, exactly:
Line 1: a heading of at most eight words that sums up the answer.
Then the answer.
Then a line "${QUOTES}" and, for each passage you cited, a line "[n] " followed by one short line copied word for word from that passage (under twenty words), fixing only obvious caption errors and punctuation.
Then one last line "${NEXT} " followed by three short follow-up questions separated by " | ", written as the visitor would ask them. Make them dig into what this answer raised (a guest, an idea, a disagreement) and only ones these episodes could answer.
Then a line "${TOPIC} " followed by what the question is about in one or two lowercase words (like "confidence", "pricing", "grief"), or "none" if you declined.
Then a final line "${PARTIAL} yes" if the passages only told part of the story, otherwise "${PARTIAL} no".`;

/**
 * Added to a look-further request only, so ordinary answers don't carry
 * the rule (a judgement in the rules slows every answer down).
 */
const FURTHER = `Look further: the last answer told only part of the story. These passages start with what comes just after the ones it cited. Add what they say that it didn't, without repeating it; if they add nothing, say so in one sentence.`;

/**
 * Answers a StevensNotes question from the DOAC transcripts: finds the
 * best passages in Neon, sends them out as the first line, then streams
 * the model's answer citing them. Once it's done, the answer's topic and
 * a count are saved in Neon (never the question or who asked) and a last
 * line says what was saved. Nothing is stored at OpenAI.
 *
 * @see lib/stevens-notes/answer.ts for the response format
 * @see lib/stevens-notes/search.ts for how passages are found
 * @see lib/stevens-notes/record.ts for what's saved
 * @see docs/decisions/011-stevens-notes-search.md
 */
export async function POST(request: Request) {
  const apiKey = process.env.STEVENS_NOTES_OPENAI_API_KEY;
  if (!apiKey || !process.env.DATABASE_URL) {
    return fail(503, 'StevensNotes is not configured.');
  }

  const body: unknown = await request.json().catch(() => undefined);
  const {
    question: raw,
    history: rawHistory,
    further: rawFurther,
  } = (body ?? {}) as {
    question?: unknown;
    history?: unknown;
    further?: unknown;
  };
  const question = typeof raw === 'string' ? raw.trim() : '';
  if (!question) return fail(400, 'Ask a question.');
  if (question.length > MAX_QUESTION) {
    return fail(413, `Keep questions under ${MAX_QUESTION} characters.`);
  }

  if (await isRateLimited(request, RATE_LIMIT_KEY, LABEL)) {
    return fail(429, TOO_MANY);
  }

  const history = readHistory(rawHistory);
  // "Look further": the same question again, read around what was cited.
  const further = readSpots(rawFurther);
  // A follow-up ("what else did he say?") is searched with the question
  // before it, so it still finds the right episodes.
  const searchFor = [history.at(-1)?.question, question]
    .filter(Boolean)
    .join('\n');

  let events: AsyncIterator<OpenAI.Responses.ResponseStreamEvent>;
  let first: string;
  let sources: SourceNote[];
  try {
    const found = further
      ? await searchFurther(question, further)
      : await search(searchFor);
    sources = found.map((source) => ({
      title: source.title,
      start: source.start,
      text: source.text,
      url: sourceUrl(source),
    }));
    const passages = found
      .map((source, i) => `[${i + 1}] ${source.title}\n${source.text}`)
      .join('\n\n');
    const stream = await new OpenAI({ apiKey }).responses.create({
      model: MODEL,
      instructions: RULES,
      input: [
        ...history.flatMap(({ question, answer }) => [
          { role: 'user' as const, content: question },
          { role: 'assistant' as const, content: answer },
        ]),
        {
          role: 'user',
          content: `# Passages\n\n${passages}\n\n# Question\n\n${
            further ? `${question}\n\n${FURTHER}` : question
          }`,
        },
      ],
      max_output_tokens: MAX_OUTPUT_TOKENS,
      reasoning: { effort: 'low' },
      store: false,
      stream: true,
    });
    events = stream[Symbol.asyncIterator]();
    // Waiting for the first words turns account errors into a clean 502.
    first = await nextText(events);
  } catch (error) {
    // Logged without the question.
    console.error(`${LABEL}: answer failed`, describe(error));
    if (isOpenAIRateLimit(error)) return fail(429, BUSY);
    return fail(502, 'StevensNotes can’t answer right now.');
  }

  const head = `${JSON.stringify({ sources })}\n`;
  /** Saves the topic and a count; the visitor already has the answer. */
  const save = async (text: string) => {
    let saved: Saved | null = null;
    try {
      const answer = readAnswer(text, sources, true);
      const topic = answer.topic === 'none' ? '' : answer.topic;
      saved = further
        ? await recordFurther(topic, answer.notes.length)
        : await recordAnswer(topic, answer.notes.length);
    } catch (error) {
      console.error(`${LABEL}: saving failed`, describe(error));
    }
    return `\n${SAVED}${JSON.stringify({ saved })}`;
  };

  return new Response(textStream(events, first, LABEL, head, save), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

interface Turn {
  question: string;
  answer: string;
}

/**
 * Where to look further, from the last answer's cited links: well-formed
 * spots only, at most {@link MAX_SPOTS}. Null when not looking further.
 */
function readSpots(raw: unknown): Spot[] | null {
  if (!Array.isArray(raw)) return null;
  return raw
    .filter(
      (spot): spot is Spot =>
        typeof spot?.episode === 'string' &&
        /^[\w-]{6,20}$/.test(spot.episode) &&
        Number.isFinite(spot?.start) &&
        spot.start >= 0
    )
    .slice(0, MAX_SPOTS);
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
