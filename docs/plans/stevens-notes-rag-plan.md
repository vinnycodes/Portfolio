# StevensNotes: answers from every DOAC episode

**Status:** In progress. Decisions made (ADR 011): Neon with pgvector, OpenAI
under its own key. Steps 1–3 done.

## Goal

Make StevensNotes work like Founders Notes, David Senra's paid companion to
the Founders podcast, whose assistant (Sage) "has read" every episode
transcript and pulls up an idea from it when you need it. Here: ask what
you're stuck on, and get an answer drawn from The Diary Of A CEO, with the
episode and minute behind each line, linking to that moment on YouTube.

The page already has this shape. Today it answers from eleven invented
sample notes (`components/sections/Brief/notes.ts`) with a keyword match.
The live version keeps the UI and the answer format (`[n]` citations, each
a short line with its episode and minute) and replaces the fixture with
search over the real transcripts.

## What we have

- 556 episodes as YouTube caption files (`~/Downloads/DOAC`, 544 MB).
- Cleaned (done): `scripts/stevens-notes/clean-captions.ts` writes one
  JSON per episode to `~/Downloads/DOAC-clean` (99 MB): title, YouTube id,
  link, and each caption line with its start second. 11.25 million words,
  about 20,000 per episode.
- Limits of the text, all from YouTube (cleaning removes only timing
  tags, repeated lines and sound cues like `[Music]`):
  - Speakers: 149 episodes (newer auto-captions) mark each change of
    speaker with `>>`, about 300 per episode, but never say who. The
    other 407 have no marks at all. Since nearly every episode is Steven
    and one guest, turns can be labelled when indexing (Steven asks and
    reads the ads; the guest answers), so answers can say "Steven asked
    …, and the guest said …" for those 149.
  - Older auto-captions also lack punctuation (218 of 556 episodes) or
    capitals (80).

## How it would work

1. **Chunk.** Cut each episode into passages of about 45 seconds of
   speech (roughly 150–200 words), overlapping a little, each keeping the
   episode, the start second and the guest from the title. About 70,000
   passages.
2. **Embed.** Turn each passage into a vector for meaning search. OpenAI's
   `text-embedding-3-small` at 512 dimensions: about 15 million tokens,
   roughly $0.30 once. New episodes are added by re-running the scripts.
3. **Store.** Postgres with pgvector on Neon (Vercel Marketplace, free
   tier 0.5 GB). Vectors stored as half-precision (`halfvec`), about 75 MB,
   plus the passage text, about 70 MB. Postgres full-text search runs
   beside it, so names and exact phrases ("Hormozi", "7-11-4") are found
   even when meaning search misses them; the two result lists are merged.
4. **Answer.** `/api/stevens-notes` takes a question, finds the best
   dozen passages (at most a few per episode, so one long episode can't
   take over), and has the model answer from them only, streaming like Ask
   Vinny. Each claim cites a passage as `[n]`; the page shows that passage
   as the note, with its episode and minute linking to
   `youtube.com/watch?v=<id>&t=<second>`.
5. **Guard it.** Same Vercel Firewall rate limit and spending cap as Ask
   Vinny. No conversation is stored: only each answer's topic and a count
   of answers and episodes opened, with nothing about the visitor
   (`lib/stevens-notes/record.ts`).

## Rules for the answers (draft)

- Answer only from the passages found. If they don't cover it, say so and
  name the closest episodes instead of guessing.
- Every point carries a citation. Credit ideas to the episode and guest
  ("on the episode with …"), never to Steven unless the passage makes it
  clear he said it.
- Quote briefly (a line, not paragraphs) and send people to the episode
  for the rest.
- Health, money and legal topics come up a lot. Report what the guest said
  as theirs and add that it isn't advice; don't turn it into a
  recommendation for the visitor.
- Stay on the podcast: decline questions the episodes can't answer
  (homework, code, other people's private lives).

## Steps

1. Chunk the cleaned transcripts, with a unit test (in the repo).
2. Set up Neon from the Vercel Marketplace; schema and indexes.
3. Embed and load the passages (a one-off script, run locally).
4. Build `/api/stevens-notes` with search, the rules and streaming.
5. Connect the StevensNotes UI to it, keeping the fixture for the brief's
   Envision and Build stills.
6. Test with a set of real questions; tune chunk size and result count.
7. ADR for the storage and search choice; agent-log entries throughout.

## Decisions needed

1. **Storage:** Neon Postgres with pgvector (recommended: hybrid search,
   free tier fits), or no database at all (a compressed vector file loaded
   by the function; free but meaning search only, and the text has to live
   somewhere else, such as Vercel Blob).
2. **Models:** stay with OpenAI, as Ask Vinny does (one key, one bill), or
   use Claude for the answers (it has built-in citations of search
   results) with OpenAI or Voyage for the vectors.
3. ~~The page's footnote~~ Decided: "Concept using real data from DOAC
   podcast episodes." The footnote is Prismic content (the brief's
   `footnote`), changed in a release when StevensNotes goes live.
4. **Transcripts' home:** they stay out of the repo. The database holds
   the passages; the raw files stay on your machine. OK?
