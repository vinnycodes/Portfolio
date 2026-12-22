# Ask Vinny: plan

**Status:** In progress: steps 1–4 done (the Firewall rule is set in the dashboard)
**Date:** 2026-12-21

Ask Vinny is the floating chat button and the footer FAQ, which already
share one conversation (`components/ask/AskProvider.tsx`). Today a question
only gets an answer if it exactly matches one of four mock entries in
`data/site.ts`; anything else gets the fallback line. This plan makes it a
chatbot:

1. **An instant answer** from OpenAI, written only from my own material,
   speaking about me ("Vinny…"), not as me.
2. **"Email Vinny"** for anyone who'd rather talk to me. It opens their
   email app with the question (and the bot's answer) filled in, so there's
   nothing to run.

Built on the FlightStory branch first, then brought to the main site.

## How it works

```
Visitor asks ──▶ /api/ask ──▶ OpenAI (my material in the prompt) ──▶ streamed answer
                                                                     + a next question
"Email Vinny" ──▶ mailto: link with the question filled in
```

### 1. The material (the "knowledge")

- **What goes in:**
  - a large set of questions and answers we write together
  - one background document: my résumé, LinkedIn and the earlier
    vinnycodes.com portfolio
- **What stays out:** the case studies and Story section. They're written
  for the page, not as facts, so the bot never reads them.
- **The Q&A lives in Prismic** as its own document type, so answers can be
  added or changed without a deploy. The publish webhook already refreshes
  the site.
- **No search to start with.** All of it fits in one request, so every
  question gets all of it. That means no vector database and no missed
  passages. OpenAI discounts a repeated prompt start, which this is. If the
  material outgrows a request, switch to search then (ADR 005's pipeline).

### 2. The answer route: `app/api/ask/route.ts`

- A Vercel function that streams the answer back. It uses the Vercel AI SDK
  with its OpenAI provider, or the OpenAI SDK directly.
- **Model:** chosen at build time from OpenAI's current models, by testing
  the question set on cost and quality. The key lives in Vercel as
  `OPENAI_API_KEY`, never in the browser.
- **Instructions to the model:**
  - Answer only from the material, about Vinny.
  - Say plainly when it doesn't cover something, and point to "Email
    Vinny".
  - Never invent employers, dates or numbers.
  - Never answer about faith, relationships, where I live, references'
    contact details or former coworkers. Say those are for me directly
    and offer "Email Vinny".
  - Offer a file only when someone asks for it, and only the one they
    asked for (the CliftonStrengths or the Seven Frequencies report).
    When an answer mentions a report, its suggested next question is the
    download (for example "Can I download his CliftonStrengths report?").
  - Stay on topic.
  - End with one suggested next question (the "infinite FAQ").
- **Downloads:** the reports live in Prismic's media library, and their
  answers link to them. The chat shows any link to a PDF as a download
  button, so no new field is needed.
- **Limits:**
  - a maximum question length
  - a short conversation history
  - a rate limit per visitor (Upstash Redis on the Vercel Marketplace, or a
    Vercel firewall rule)
  - a monthly spending cap on the OpenAI project
- **Front end:** answers plug in at `useLocalConversation` in
  `AskProvider.tsx`. The chat window, footer FAQ and suggested questions
  stay as they are and just get streamed text.

### 3. "Email Vinny"

- A button in the chat. It's always there, and the bot points to it when it
  can't answer.
- It opens a `mailto:` link to my contact address, with the subject and
  body filled in: the question, and the bot's answer if there was one.
- Nothing is stored and nothing is sent on their behalf.

## Services (a new ADR 010, per ADR 005)

| Need       | Choice                                   | Why                      |
| ---------- | ---------------------------------------- | ------------------------ |
| Answers    | OpenAI                                   | My choice                |
| Q&A        | Prismic (new document type)              | Edit without a deploy    |
| Rate limit | Upstash Redis, or a Vercel firewall rule | Small, works from Vercel |
| Contact    | `mailto:`                                | Nothing to run           |

## Steps, each its own commit

1. **ADR 010,** and the OpenAI key (mine to create), set in Vercel with a
   spending cap.
2. **The Prismic Q&A type.** Then we write the questions and answers
   together, and I approve every one.
3. **The answer route,** wired into the chat with streaming. Test it with
   the question set, including questions it should turn down. Built with
   the OpenAI SDK's Responses API on `gpt-6.1-terra` (the cheapest current
   model; `OPENAI_MODEL` overrides it). Suggested questions answer from
   Prismic as written, without the model.
4. **The rate limit.** A Vercel Firewall rule (`ask-vinny`, 20 questions
   per 10 minutes per IP) checked with `@vercel/firewall`.
5. **The "Email Vinny" button.**
6. **A line in the chat** saying answers are written by AI from Vinny's
   material.

## Later, if wanted

- **Telegram handoff:** the question goes to my phone, and my reply shows
  in the chat. This needs storage, a webhook and a bot.
- **"Add to FAQ"** from those replies.
- **Search over the material,** if it outgrows one request.
