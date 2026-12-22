# 010 - Ask Vinny

**Date:** 2026-12-21
**Status:** Accepted

## Context

The chat button and the footer FAQ share one conversation
(`components/ask/AskProvider.tsx`). Its answers are four exact-match
placeholders in `data/site.ts`, held for an "infinite FAQ" that answers
anything about my work. ADR 005 deferred choosing AI and storage providers
until a feature needed them. This is that feature, built for the
FlightStory site first.

The material it answers from is small: a set of approved questions and
answers plus a background document (résumé, LinkedIn, the earlier
vinnycodes.com portfolio). It is a few tens of thousands of words at most.

## Decision

- **Answers come from OpenAI,** through a Vercel function (`/api/ask`) that
  streams them to the chat. The model is picked when the route is built, by
  running the question set through OpenAI's current models for cost and
  quality. The key stays on the server (`OPENAI_API_KEY`), and the OpenAI
  project has a monthly spending cap.
- **All the material goes into every request.** No embeddings or vector
  database yet: at this size, search could only miss passages. OpenAI
  discounts a repeated prompt start, so the material leads the prompt and
  the question comes last. If the material outgrows a request, ADR 005's
  pipeline (chunks and pgvector) replaces this.
- **The material comes from Prismic,** which stays the source of truth.
  It is written for the bot, not read off the page: the case studies and
  Story section are marketing copy, so the bot never answers from them.
  - `ask_answer`: one question and its approved answer per document,
    optionally marked as a suggested question. This replaces the
    placeholders in `data/site.ts`.
  - `ask_background`: one document with background no single answer
    covers: the résumé, LinkedIn and the earlier portfolio.

  Publishing clears the cache through the existing webhook, so a new answer
  needs no deploy. This reverses "FAQ answers stay out of Prismic" from the
  first Prismic build: the AI answers from them now, instead of in place of
  them.

- **The bot speaks about me ("Vinny…"),** not as me. It answers only from
  the material. It says so when the material doesn't cover a question,
  never invents employers, dates or numbers, and ends with one suggested
  next question. Some topics it never answers (faith, relationships,
  where he lives, references' contact details, opinions on former
  coworkers); it says those are for Vinny directly and offers the email.
- **Files can be downloaded from an answer.** The CliftonStrengths and
  Seven Frequencies reports are in Prismic's media library, and their
  answers link to them. The chat shows a link to a PDF as a download
  button. The bot offers a report only when someone asks for it, and only
  the one they asked for.
- **To talk to me, visitors email me.** An "Email Vinny" button opens a
  `mailto:` link with the question filled in. Nothing is stored or sent for
  them.
- **Abuse limits:** a maximum question length, a short history, and a rate
  limit per visitor. The rate limit is a Vercel firewall rule if that's
  enough, or Upstash Redis.

## Consequences

### Positive

- The only new service is OpenAI, plus Upstash if the firewall rule isn't
  enough.
- Answers are edited in Prismic like the rest of the site.
- Every answer can see all of the material.

### Negative

- Every question costs tokens, which the cap and rate limit bound.
- Questions are sent to OpenAI. The chat says its answers are written by
  AI.
- No one can reach me inside the chat. A Telegram handoff stays an option
  for later (see `docs/plans/ask-vinny-plan.md`).
