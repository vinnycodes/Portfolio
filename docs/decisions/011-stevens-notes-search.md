# 011 - StevensNotes search

**Date:** 2026-12-22
**Status:** Accepted

## Context

StevensNotes started as a concept with eleven invented sample notes and a
keyword match (`components/sections/Brief/notes.ts`). It is becoming a
working search over 556 episodes of The Diary Of A CEO, modelled on
Founders Notes: ask what you're stuck on, get an answer drawn from the
episodes, with the episode and minute behind each line.

Unlike Ask Vinny (ADR 010), the material can't be sent with every
question: 11.25 million words is about 18.5 million tokens. The answer
step has to find the few passages that matter first (retrieval-augmented
generation, RAG).

## Decision

- **Transcripts:** YouTube's captions, cleaned on Vinny's machine
  (`scripts/stevens-notes/clean-captions.ts`), never committed. The
  database holds the text cut into passages; the raw files stay local.
- **Passages:** about a minute of speech (100–220 words), overlapping by
  about 30 words, breaking at a change of speaker where the captions mark
  one (`src/lib/stevens-notes/chunk.ts`). About 90,500 of them.
- **Storage:** Neon Postgres (Vercel Marketplace, free plan, Washington
  D.C.) with pgvector. Vectors as `halfvec(512)` with an HNSW index for
  meaning search, and a generated `tsvector` with a GIN index for exact
  words and names. One database serves every environment.
- **Vectors:** OpenAI `text-embedding-3-small` at 512 dimensions, under
  its own key (`STEVENS_NOTES_OPENAI_API_KEY`) and OpenAI project, so its
  spending is separate from Ask Vinny's.
- **Driver:** `@neondatabase/serverless`, which talks to Postgres over
  HTTPS (and WebSockets for long jobs), so short-lived Vercel functions
  don't hold open connections.
- **Loading:** a resumable script run locally
  (`scripts/stevens-notes/index.ts`); new episodes are added the same way.

Rejected: a vector file bundled with the function (free, but meaning
search only, and the passage text would need another home); Claude for
the answers (one provider for StevensNotes and Ask Vinny keeps one way of
working).

## Consequences

- The site depends on a database for the first time; if Neon is down,
  StevensNotes can't answer (the rest of the site is unaffected).
- Re-indexing everything costs about $0.37 and a few minutes, so chunk
  sizes and speaker labels can be changed and rebuilt freely.
- Auto-captions never name the speaker; 149 episodes mark changes of
  speaker with `>>`, the rest don't. Answers credit the episode and guest.
- The free plan's 1 GB holds this with room to spare (passages, vectors
  and indexes are a few hundred MB).
