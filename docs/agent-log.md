# Agent Log

Running log of decisions, learnings, and pitfalls encountered during development. Newest entries first.

---

## 2026-12-23 - Ask Vinny: answer as fully as the material supports

### What

- The length rule "usually two to five sentences, longer for several
  things" became "answer as fully as the material supports, with no
  filler. Use short paragraphs."
- Both chats now run on `gpt-5.6-terra` via `OPENAI_MODEL` and
  `STEVENS_NOTES_MODEL` in Vercel (Config, all environments). It sits in
  OpenAI's free daily data-sharing group, so cost no longer argues for
  short answers.

### Learnings

- Timed locally on `gpt-5.6-terra`: short questions 1.2-4.5s, broad ones
  3.4-9.6s. Narrow questions still get two or three sentences; the
  literal rule didn't add padding or slow answers down.
- The material sits in `instructions` and is identical every request, so
  OpenAI's automatic prompt caching applies to it.

### Pitfalls

- Local dev reads the model from `.env.local`; without the two variables
  there it tests `gpt-6.1-terra`, not what the site runs.

---

## 2026-12-23 - Ask Vinny: images in answers

### What

- `ask_answer`'s answer field now allows images. `toAnswerText` writes
  them as `![alt](url)`, and the rules keep them as written, like links.
- `AnswerText` shows an image on its own line, faded in like the words,
  at most the chat's width and 22rem tall, asked of Prismic at 900px.
  Only images from Vinny's Prismic library (`images.prismic.io/u9hlwc49/`)
  show; any other is left out, so the model can't show one from
  elsewhere. Suggested answers (shown as written) show theirs too.
- Tested in the browser with a stand-in answer: the Prismic portrait
  showed, an outside image was dropped.

### Pitfalls

- `![alt](url)` contains a link, so the link pattern takes an optional
  `!`, and the streaming cut-off keeps the `!` with a half-written image.
- The chat keeps line breaks, so the ones around an image doubled the
  gap; they're dropped, and its margin spaces it.
- An image only shows when the model uses the answer it's in.

---

## 2026-12-22 - Ask Vinny: answers as long as the question needs

### What

- Checked every limit. Nothing was cut off mid-answer (all long tests
  kept their follow-ups), but "two to five sentences" squeezed broad
  questions: the CliftonStrengths walk-through became three sentences.
- Rule: usually two to five sentences; when a question asks about
  several things or for a full walk-through, cover each one in short
  paragraphs. Broad answers roughly doubled (career 813 → 1,666
  characters); simple ones are unchanged, and timing is the same (2–7s).
- `MAX_OUTPUT_TOKENS` 700 → 2,000 as a ceiling only (it counts the
  model's reasoning, and a cut-off answer ends silently without its
  follow-ups). Questions may be up to 1,000 characters (was 500).
- Kept: six earlier turns, each up to 2,000 characters, and the 1,200
  character answer in the Email Vinny draft (a mailto link's length).

---

## 2026-12-22 - Ask Vinny: friendlier when it has no exact answer

### What

- Testing found the newsletter question got a flat "I don't know …
  email Vinny", and culture answers were thin. Both are content: there's
  no newsletter answer in Prismic, and the culture answers are one or two
  sentences. Vinny is adding fuller answers there himself.
- Rules: with no direct answer, start "Vinny hasn't talked about that
  specifically, but" and give the nearest answer; with nothing related,
  say warmly it hasn't been covered here yet and point to Email Vinny,
  never "I don't know". Answers may run to five sentences, not four.

### Pitfalls

- "If something is close, share that and say how it relates" took
  answers from about 2s to 10–30s; the plain "No direct answer? Start …"
  does the same in about 2s. Same lesson as StevensNotes: rules that
  ask for judgement slow every answer, so time a few after any change.

---

## 2026-12-22 - StevensNotes: Look further

### What

- The model ends each answer with a hidden `Partial: yes/no` line
  (read like `Topic:`). On a partial answer ("Steven says little about
  his parents") the follow-up chips start with **Look further**.
- Look further sends the same question with the last answer's cited
  spots (episode and second, read back from their links). The search
  reads the passages from a minute before to six after each of up to
  three spots, then runs a wider search (30 passages, four an episode).
  It comes back as its own turn, "Look further", with its own sources.
- A look further is logged as a `looked further` event and doesn't
  count the topic again. It's offered once: not under its own answer.
- Parents test: the look further read on in the Jaackmaate episode and
  found Steven talking about his mother, which the first answer missed.

### Pitfalls

- Putting the look-further rule in the shared rules took every answer
  back to about 50s, like the long attribution rule did. It's sent only
  with a look-further request; the rules gain only the one-line
  `Partial:` format line, and answers stay about 6s.

---

## 2026-12-22 - The nav lists only sections on the page

### What

- `assemble()` in `data/portfolio.ts` filters `site.navigation` by
  whether each section is on the page (Brief, Role and Lab need their
  slice's title; the rest always show). Role's slice was removed in
  Prismic, so its link and its `r` shortcut are gone; the nav is Home,
  Brief, Work, Lab, Story. Removing a section in Prismic now drops its
  link too.

---

## 2026-12-22 - VinnyBuilds' scenes open its case study

### What

- Each panel in a case-study project's row now opens its case study,
  like a Meltwater highlight card: `ProjectShot` takes `study` and lays
  a `CaseStudyLink` over the panel ("Open <title>"). The panels already
  had the violet hover.
- The case study's gallery skips the first scene, which already leads
  the page; the other two sit side by side.

---

## 2026-12-22 - StevensNotes: who said it, titles, and a 12-question test

### What

- Ran 12 real questions (Steven's views, named guests, health, money,
  vague, off-topic). Most answers were good; the risk was words credited
  to Steven that may have been a guest's.
- Rules: credit each idea to the guest or episode ("in his conversation
  with …"); "Steven says" only for his own companies, the podcast or his
  own life, and his questions aren't his views. Never mention excerpts
  or transcripts; no italics or asterisks.
- Search adds a third list, by episode title: episodes sharing two or
  more of the question's words with their title (up to four), their
  closest passages, counted double in the fusion. Numbers like "7-11-4"
  are split so they match "7,11,4". "What is the 7-11-4 hack?" now finds
  Daniel Priestley's episode, and Simon Sinek's question finds all four
  of his episodes (was one passage).
- `readAnswer` drops asterisks from the heading and answer.
- Expanded StevensNotes now opens on the latest question: the "show the
  latest" effect ran before the saved turns loaded, so it waits for them.
- On the rerun, every "Steven says" was checked against its passage and
  was his.

### Pitfalls

- A longer, judgement-heavy attribution rule ("only when unmistakable …
  when it could be either …") made answers take 35–60s instead of about
  6s: the model paused to weigh each line as it wrote. It looked like
  OpenAI being slow until the deployed preview, on the old rules,
  answered in 7.5s. The short, mechanical rule is as strict and keeps
  answers at about 6s. Time a few questions after any rule change.

---

## 2026-12-22 - FlightStory + VinnyBuilds gets its three scenes

### What

- `Work/FlightStoryScenes.tsx`: the redesign preview's three pixel
  scenes (the founder's idea going live, the interview saved as
  timestamped notes, the team assembling a screen), with their 8s
  stepped motion in `FlightStoryScenes.module.scss`. Each has a
  `role="img"` label; with reduced motion each rests on its ending.
- Project gains an Illustrations select ("flightstory", `292fcc4`,
  pushed to Prismic). When set, the row's three panels and the case
  study's gallery show the scenes in place of screenshots, and the case
  study leads with the first. A release sets it on the project.
- `ProjectShot` takes `art` in place of an image, and `fit` to size a
  panel to the scenes' own shape (160×86 wide, 160×104 otherwise).

### Pitfalls

- The scenes crop with `slice`. In a row the screen tucks under the
  panel's edge, which is fine; the case study's shorter panels cut their
  titles until `fit` matched the panels to the scenes.
- Deploy this code before publishing the release; until then the
  project keeps its placeholders.

---

## 2026-12-22 - Meltwater Summit gets its own scene

### What

- New `summit` pixel scene in `Work/HighlightArt.tsx`, converted from
  the redesign's preview: three climbers reach one peak, its flag
  unfurls, New York, Asia and London's flags turn to the shared colour,
  and the ticket goes from early bird to regular, on a 7s stepped loop.
  Its motion is in `Work/Summit.module.scss`; with reduced motion it
  rests on the last frame.
- The FS Project Illustration select gains "summit" (`3b9e2cf`, pushed
  to Prismic). A release sets Meltwater Summit to it.
- An unknown scene now falls back to cache-first instead of breaking the
  page, so a Prismic value can arrive before the code that draws it.

### Pitfalls

- Deploy this code before publishing the release; the fallback only
  helps builds that already have it.

---

## 2026-12-22 - Ask Vinny sends résumé requests to email

### What

- A visitor asking Ask Vinny for the résumé or CV (again) is told Vinny
  is happy to send it and pointed to the "Email Vinny" button. A rule in
  `api/ask/route.ts`; no résumé is hosted or linked anywhere, by choice
  (it carries a phone number).

---

## 2026-12-22 - Empty list pages 404

### What

- `/reading`, `/notes` and `/inspiration` came from the main portfolio's
  Lab lists. On this branch nothing links to them and Prismic has no
  reads, notes or inspiration, so each showed a big heading over nothing.
- `toCaseStudies` now leaves a list out when it has no entries (or, for
  inspiration, no groups), so its page finds no case study and shows the 404. Adding items in Prismic brings a page back; nothing was deleted.

---

## 2026-12-22 - Case study text keeps links, bold and italics

### What

- The Narrative slice's Body allowed plain paragraphs only, so case study
  text couldn't link or emphasise anything. It now allows `strong`, `em`
  and `hyperlink` (model pushed to Prismic in `2b1c25e`).
- `rich()` and its span mapping moved from `data/flightstory.ts` to
  `data/prismic.ts`, so case studies use the same mapping the FlightStory
  page does (flightstory.ts re-exports it). Narrative `body` is now
  `RichParagraph[]`, and `CaseStudy.tsx` renders it with `RichText`, with
  links underlined.
- Book notes, story fixtures and the mapper test moved to the new shape;
  the test covers a bold span.

### Pitfalls

- Until this code is deployed, formatting added in Prismic is dropped
  (the old code reads plain text), but nothing breaks.

---

## 2026-12-22 - The Lab slice says what its fields are for

### What

- `fs_concept` was named "FS What we could build next" from an earlier
  page, but it now feeds two places: the StevensNotes heading and intro
  in the Monday brief, and the Lab section. It's renamed "FS Lab" and
  each field's label says where it shows ("StevensNotes heading (shows
  in the Monday brief)", "Lab title", "Lab intro", "Lab side
  projects").
- `plan` and `disclaimer` are removed: nothing read them since the pitch
  moved into the brief. Their old values stay stored in the document,
  unread.
- `prismicio-types.d.ts` regenerated. API ids are unchanged, so the code
  and content are untouched.

### Pitfalls

- The `prismic` CLI now asks for `--task-id` and `--user-intent` on every
  command (`prismic task-id` gives one).
- Moving the StevensNotes fields (and the hard-coded sticky note in
  `Brief/brief.ts`) into `fs_brief` is a later step.

---

## 2026-12-22 - Story's last role no longer stays faded

### What

- The experience list's scrolling box faded its foot all the time, so
  even scrolled to the end the last role (Elevation Church) looked faded
  out. The box is now a small client component (`About/Scroller.tsx`)
  that sets `data-more` while there's more below; the fade only applies
  then.

---

## 2026-12-22 - "CRM" becomes "Topics"

### What

- The strip's third system was called CRM, but nothing about people is
  kept, only a tally of topics. It's now "Topics", and its line reads
  `“quitting” asked 3 times` (or `asked once`) instead of
  `Saved: quitting (asked 3×)`, which read as if something had quit.
- The Learn step's sample numbers stay as they are, by choice.

---

## 2026-12-22 - The brief's systems strip tells the truth

### What

- StevensNotes is live, but the strip under the Monday brief still said a
  topic was "saved" to a CRM and "logged" to a warehouse when nothing
  was. Both are now real, in Neon:
  - `topics` (the CRM): one row per topic per environment, with how often
    and when it was asked. The model names the topic on a last line
    (`Topic: confidence`).
  - `events` (the warehouse): one row per answer (`answered` or
    `no match`, with the number of sources) or episode opened. No
    question text, IP or visitor id.
- The answer route saves both once the answer has streamed, then sends a
  last line (after an ASCII record separator) saying what was saved. A
  failed save never breaks the answer; the strip says "Not saved".
- Episode links send a beacon to `/api/stevens-notes/opened` (rate
  limited under its own key).
- The strip now reads, e.g., "Found 20 passages · 6 sources cited ·
  10.5s · Saved: quitting (asked 1×) · Logged, no name kept". On Ship it
  waits once ("556 episodes, waiting for a question") and the others say
  what they'll do.

### Learnings

- Rows carry `env` (`VERCEL_ENV`, or "development") instead of writing
  only on Vercel, so local runs can be tested without counting towards
  the live site.

### Pitfalls

- The Learn step's funnel (1,900 asked, 820 opened, 570 came back) is
  still made up. The data to replace the first two now exists; "came
  back" would need an anonymous cookie.

---

## 2026-12-22 - Why FlightStory keeps Prismic's line breaks

### What

- The quote rendered as one `<p>`, so the blank line between paragraphs
  in Prismic collapsed into one block. It now splits at blank lines into
  paragraphs (spaced 0.6em), and single line breaks stay as breaks
  (`whitespace-pre-line`). The era cards' text keeps line breaks too.
- The quote is slightly smaller (24–42px, was 28–50px) now that it runs
  to two paragraphs.

### Learnings

- Prismic Key Text fields keep `\n` in their value; HTML just ignores it
  unless the markup or `white-space` honours it.

---

## 2026-12-22 - FlightStory hero buttons are set in Prismic

### What

- `fs_hero`'s `primary_label` and `secondary_label` text fields are now
  the Link fields `primary` and `secondary`. The link's text is the
  label and its URL the destination: a section anchor such as `#brief`,
  or any address. New tab is allowed.
- `data/flightstory.ts` maps each one with `button()` to a `HeroButton`
  (`label`, `href`, `newTab`). An empty link falls back to `#brief` or
  `#work`, the destinations hard-coded before.
- `FlightHero` renders them through `HeroLink`. Anchors stay plain links,
  so the global `scroll-behavior: smooth` still glides to the section.
- The release "FlightStory hero buttons as links" fills the new fields
  with today's labels and destinations. It is drafted, not published.

### Learnings

- One Link field with `allowText` holds a button's label and destination
  together, which is simpler for the editor than two fields per button.
- Prismic web links accept bare anchors (`#brief`); the Concept rich
  text already stored `#play` the same way.

### Pitfalls

- The model was pushed before the release was published, so until it
  is, the published hero has empty button labels (the links still fall
  back to `#brief` and `#work`). Publish the release with the code.
- The old `primary_label`/`secondary_label` values stay in the stored
  document but are no longer in the model, so nothing reads them.

---

## 2026-12-22 - "Show me StevensNotes" in the chats

### What

- Once StevensNotes comes up in the latest question or answer, both chats
  lead their suggestions with "Show me StevensNotes". It doesn't ask
  anything: it takes the visitor to the Monday brief, jumps to the Ship
  step (where StevensNotes runs live) and scrolls the window into view.
  The chat window closes so it doesn't cover the demo.
- It travels as a window event (`lib/show-stevens-notes.ts`): the chats
  send it, `MondayBrief` and `AskChat` listen, so neither needs to know
  how the other works.

### Learnings

- Going to the brief's own Ship step, rather than opening the full-screen
  StevensNotes overlay, keeps the visitor on the page and shows the demo
  in the context it was built for.

### Pitfalls

- The footer FAQ marks a question as "asked here" so it can scroll to the
  answer. The chip adds no answer, so it must not set that mark, or the
  next question asked in the chat window would pull the page to the FAQ.

---

## 2026-12-22 - StevensNotes says what it searches

### What

- The headline is "Hundreds of conversations. One question." (was "What
  are you stuck on?"), with a line under it: "Explore the ideas, lessons
  and perspectives shared on The Diary Of A CEO." The box asks "What are
  you curious about?", and the opening line says answers come from the
  DOAC podcast. Copy from Vinny's mock, kept in the screen's Anton style.
- The /stevensnotes description matches.

### Pitfalls

- The new line needed adding to the Envision wireframe's selectors
  (`.about`), or it would show as text on the sketch.

---

## 2026-12-22 - One StevensNotes conversation, kept for the tab

### What

- The conversation moved out of `StevensNotes.tsx` into
  `lib/stevens-notes/conversation.ts`, a small store read with
  `useSyncExternalStore`. The brief's StevensNotes and the expanded one
  share it: a question asked in the brief keeps streaming into the
  expanded view, earlier turns included.
- Finished turns are kept in sessionStorage, so a refresh or opening
  /stevensnotes keeps the thread for that tab. Nothing is stored on the
  server.
- Each screen still does its own motion from the turns' phases
  (searching, settling, writing, done): a screen that opens partway jumps
  the dial to where things are instead of replaying the spin. The
  Envision and Build stills render the sample answer locally, so stepping
  back through the brief can't wipe the conversation, and the Ship demo
  types its question only if the visitor hasn't asked anything yet.
- The /stevensnotes description and its link-preview card no longer say
  "sample notes".

### Pitfalls

- The store has to read sessionStorage lazily (on first subscribe), and
  the server snapshot stays empty, or hydration wouldn't match.

---

## 2026-12-22 - StevensNotes rate limit

### What

- StevensNotes uses the site's one Firewall rule (`ask-vinny`) with its
  own count: `lib/openai-stream.ts` passes `rateLimitKey` as the feature
  and the visitor's IP (`stevens-notes:<ip>`, `ask-vinny:<ip>`), so each
  feature allows 20 questions per 10 minutes per visitor and neither
  uses up the other. Over the limit, StevensNotes shows "You've asked a
  lot quickly. Try again in a few minutes."

### Learnings

- Hobby allows one rate-limit rule (a second needs Pro), but
  `checkRateLimit` takes a `rateLimitKey` (defaulting to the IP), so one
  rule can keep separate counts. No dashboard change was needed.

### Pitfalls

- Ask Vinny's counts are now keyed `ask-vinny:<ip>` instead of the bare
  IP, so existing counts start again once this deploys.
- Untested locally: the check only runs on Vercel.

---

## 2026-12-22 - StevensNotes as a conversation

### What

- Questions post into a running conversation: the question flies from
  the box (or the chip) into the answer area as a bubble, the box clears,
  and earlier answers stay above. The newest question is followed to the
  top while its answer streams in, as Ask Vinny does.
- Each answer ends with three follow-ups drawn from what it said; they
  replace the starter chips. The last three turns go along with each
  question, and a follow-up is searched together with the question before
  it, so "how long does it take?" still finds the breakup episodes.
- Fuller answers: the model gets 20 passages (still at most two per
  episode) and is asked for every distinct idea, usually four to seven
  guests, in about 100 to 180 words. It may credit Steven where he's
  clearly the one speaking, and says which views are his and which are
  guests'.
- Prismic release "StevensNotes: real DOAC data footnote" changes the
  brief's footnote; not published.

### Pitfalls

- The answer area was keyed on the input's text, so every keystroke
  remounted it and replayed its entrance (the flash). Turns are now keyed
  by id.
- Scrolling a new question to the top right after it's asked fails:
  there isn't enough content under it yet. It keeps following while the
  answer grows.

---

## 2026-12-22 - StevensNotes answers from every episode

### What

- `/api/stevens-notes` finds the ten best passages (`lib/stevens-notes/search.ts`)
  and streams an answer citing them: a heading, the answer with `[n]`,
  then a short quote from each cited passage. The passages go out first
  as one line of JSON; `lib/stevens-notes/answer.ts` reads the rest.
- Search merges meaning search and full-text search (any of the
  question's words) by reciprocal rank fusion, at most two passages per
  episode.
- The StevensNotes page asks the route for every question, chips
  included; the dial counts 556 episodes and rests on a topic when the
  question matches one. Each note links to its episode at that minute.
  The Envision and Build stills keep the fixture answer.
- Ask Vinny's stream, Firewall and logging helpers moved to
  `lib/openai-stream.ts` so both routes share them.

### Learnings

- A quote is shown only if it's really in the passage (compared on
  letters and digits); otherwise the note shows the passage's opening
  words, so nothing is put in a guest's mouth.

### Pitfalls

- `websearch_to_tsquery` needs every word, so a whole question matched
  nothing; the words are OR-ed instead. A function in `FROM` can't take a
  `::` cast straight after it, hence `CAST(… AS tsquery)`.
- Sponsor reads ("go to the diary.com…") rank for vague questions; the
  rules tell the model to ignore them. Episode titles aren't searched, so
  a phrase only in a title ("7-11-4") isn't found yet.

---

## 2026-12-22 - StevensNotes: passages in Neon

### What

- `src/lib/stevens-notes/chunk.ts` cuts an episode into passages of
  about a minute (100–220 words, 30 words of overlap, breaking at a
  change of speaker where marked). All 556 episodes make about 90,500.
- `src/lib/stevens-notes/embed.ts` turns text into 512-number vectors
  with OpenAI's `text-embedding-3-small`, under StevensNotes' own key.
- Neon Postgres from the Vercel Marketplace, with pgvector 0.8.7.
  `scripts/stevens-notes/schema.ts` creates `episodes` and `passages`;
  `scripts/stevens-notes/index.ts` loads them and builds the meaning
  index. New dependency: `@neondatabase/serverless`.
- Decision recorded in ADR 011.

### Learnings

- A first test search ("How should I ask my boss for a raise?") found
  Simon Sinek's answer at 52:17, so the passages and vectors line up.
- Building the HNSW index once after loading is much faster than
  keeping it up to date row by row, so a test run's index was dropped
  before the full load.

### Pitfalls

- Four episodes embedded at once ran past OpenAI's 1 million tokens per
  minute, and the client gave up after its default two retries. Retrying
  more (ten times, three at once) still ran over, since all three kept
  sending. The load now paces itself to 800,000 tokens a minute, keeping
  a running count of the last minute's requests.
- Building the meaning index with 512MB of working memory ran Neon's
  free compute out of memory. It now uses 128MB and spills to disk. Each episode is saved in one transaction, so a stopped run
  leaves no half-loaded episodes and simply resumes.

---

## 2026-12-22 - StevensNotes: cleaning the DOAC captions

### What

- `src/lib/stevens-notes/captions.ts` turns a YouTube caption file into
  clean lines, each with its start second, and reads the title and
  YouTube id from the file name. Tested in `captions.test.ts`.
- `scripts/stevens-notes/clean-captions.ts` runs it over a folder and
  writes one JSON per episode outside the repo. All 556 episodes: 11.25
  million words, in 7 seconds.
- `tsconfig.json` allows `.ts` import paths, so Node runs the script
  directly.
- Plan for the search and answers: `docs/plans/stevens-notes-rag-plan.md`.

### Learnings

- The repo we looked at (video-blog-suggester-yt) never had to clean
  captions: it downloads SRT through the YouTube API as the channel's
  owner. Downloaded auto-captions repeat every line (once with word
  timings, once without), so only the timed lines are kept. Five
  episodes have plain captions instead, joined cue by cue.

### Pitfalls

- Newer auto-captions mark each change of speaker with `>>` (149 of 556
  episodes, about 300 per episode), stored encoded as `&gt;&gt;`, which
  a first search for `>>` missed. They never say who is speaking. Older
  auto-captions also lack punctuation (218 episodes) or capitals (80);
  that comes from YouTube, not the cleaning.
- Caption cues are padded with lines of one space; editors strip them
  from test fixtures, so the test writes them out explicitly.

---

## 2026-12-22 - The chat window opens out of its button

### What

- The chat window grows out of the chat button and shrinks back into it,
  as in the design (#ask .cx1–.cx4, .sk). Four nested clips start slid
  apart by the gap between the window and the button, so only the
  button's rectangle shows; they slide together while the button's
  gradient fades off the window, then the shadow and border fade in.
- `AskChat` keeps the window mounted while it shrinks (`shown`), and
  `AskPanel` measures the button and itself to set `--tx`, `--ty`,
  `--dx` and `--dy` before each open or close.

### Learnings

- The clips only hide; the inner two slide the content back by the same
  amounts, so the content never moves while the window grows.

### Pitfalls

- Nested selectors (`.panel > .clip > .clip > .clip`) outranked the
  `.panel[data-open] .clip` rule, so the inner clips stayed shifted once
  open. Each clip has its own `data-clip` value instead.
- `calc(var(--dx, 0) * -1)` is invalid while `--dx` is unset (a bare
  `0` times a number isn't a length), so those clips had nothing to
  transition from. The negative offsets are set as their own variables.
- A new window's first style has no measurements, so setting them started
  a transition towards the closed position, and opening turned it
  straight back. It jumps there with transitions off (`data-still`), with
  a style pass between each step, before opening.
- React runs effects twice in development; the second run found the
  window opening and restarted it. It now skips a window already open.
- Frame timings measured in a hidden browser pane are meaningless: the
  page gets almost no frames there.
- The report download card's icon was an SVG string long enough to fail
  `classnames.test.ts`, which flags long string literals. It's now built
  with DOM calls (`downloadIcon()` in `AnswerText.tsx`).

---

## 2026-12-22 - The FAQ flight covers only what's on screen

### What

- When the chat button flies into the footer FAQ, its gradient blob now
  grows to cover only the part of the FAQ on screen (`onScreen` in
  `components/ask/flight.ts`), then wipes away as before.

### Learnings

- The blob followed the FAQ's full box, and the FAQ grows with every
  answer, so after a long conversation the blob was many screens tall
  and the wipe took a long time to cross it.

### Pitfalls

- While the FAQ is still below the screen, nothing of it is visible, so
  the blob keeps the FAQ's top and is at most one screen tall until the
  FAQ scrolls in.

---

## 2026-12-22 - Report downloads: offered directly, shown as a file

### What

- When an answer is about CliftonStrengths or Seven Frequencies, it now
  ends with that report's download link instead of "Ask to download it"
  (route rules, and the two Prismic answers in the "Ask Vinny: report
  download links" release).
- A report link is shown as a file on its own line: a download icon, the
  name, and "PDF" under it, outlined, turning violet on hover
  (`.download` in `components/ask/motion.module.scss`). It replaces the
  solid violet button.

### Learnings

- The Prismic answers are written in Vinny's words; only the closing
  line changed, to the link he already had for each report.

### Pitfalls

- A link at the end of a sentence (`[name](url).`) streamed in as raw
  text. `AnswerText` dropped the last unfinished word before looking for
  an open `[`, and the link plus its full stop counted as one word, so
  the link's start was written as plain text before its end arrived.
  It now drops the word first, then holds back any open link.

---

## 2026-12-22 - Ask Vinny follows the conversation, and moves like the design

### What

- The model now ends each answer with up to three follow-ups
  (`Next questions: A? | B? | C?`) drawn from what was just asked, so the
  suggestions move with the conversation instead of repeating the
  starters. `splitNext` returns them as a list, and the provider puts
  them ahead of the Prismic starters (four at most once a chat has
  started).
- Answers are written in word by word at an even pace, with a turning
  sparkle and "Thinking" until the first word (`AnswerText`). Suggestions
  rise in one after another once the answer has finished
  (`SuggestedQuestions`). Ask becomes Stop while an answer is written,
  and Stop keeps what has arrived so far.
- In the chat window, a question travels from the suggestion or text box
  into place, the chat scrolls to keep the new answer in view, and the
  suggestions sit under the latest answer. In the footer FAQ, older
  answers glide down when a new one is added.
- The shared motion lives in `components/ask/motion.module.scss`.
- The window's grow-out-of-the-button opening from the design isn't
  ported yet.

### Learnings

- `AnswerText` adds words to the page itself (in a layout effect) rather
  than rendering them, so each word keeps the moment it first appeared
  and React never replays its animation. Words still being written, and
  links whose `(url)` hasn't arrived, are held back until complete.
- Answers already in the log when the chat window opens are shown
  without animation (`animate`).

### Pitfalls

- The suggestions wait for the answer's last word by reading the page's
  running word animations, in a microtask, because the FAQ renders its
  suggestions before its answers.

---

## 2026-12-22 - Email Vinny and the AI note

### What

- `components/ask/EmailVinny.tsx` puts one line under both chats (the
  chat window and the footer FAQ): "Answers are written by AI from
  Vinny's own words." followed by an "Email Vinny" link.
- The link is a `mailto:` to the site's email, filled in with the latest
  question and the chat's answer, so a visitor can send it as is or add
  to it. Before any question, it opens with the subject "A question for
  Vinny". Long answers are cut at 1,200 characters to keep the link
  within what mail apps accept.
- The line's text and the address are in `FAQ_CHAT` (`data/site.ts`),
  next to the greeting and fallback.

### Learnings

- The bot's rules already sent visitors to "the Email Vinny button", so
  this closes that loop without changing the prompt.

### Pitfalls

- A component prop named `content` clashes with the `content` attribute
  on a paragraph's props, so `EmailVinny` omits it from the spread type.

---

## 2026-12-22 - Ask Vinny rate limit

### What

- `app/api/ask/route.ts` checks the Vercel Firewall rule `ask-vinny`
  (`@vercel/firewall`'s `checkRateLimit`, keyed by IP) before a question
  goes to OpenAI. Over the limit, the visitor gets a 429 and the chat says
  "You've asked a lot quickly. Try again in a few minutes, or email
  Vinny." The window and count live in the Firewall dashboard: 20
  questions per 10 minutes per IP, which matches what OpenAI's tier 1
  allows the whole site and costs one abuser at most about 72¢ an hour.
- When OpenAI's own per-minute limit is hit, the chat now says "Lots of
  questions right now. Try again in a minute, or email Vinny." instead of
  the generic fallback.
- Suggested questions never reach the route, so they don't count.

### Learnings

- On Hobby, the Firewall allows one rate-limit rule, which is all this
  needs, so no Redis or other new service.
- `checkRateLimit` only works on Vercel. Locally it returns "not limited"
  and warns, so the route skips it unless `VERCEL` is set.

### Pitfalls

- The check fails open: if the rule is missing or the check errors, the
  question still goes through (logged), and the OpenAI spending cap is
  the backstop.
- OpenAI's limit is for the whole account (10,000 tokens a minute on
  tier 1, about 5,300 per question), so the per-visitor limit protects
  the budget but doesn't raise how many questions the site can take.

---

## 2026-12-22 - Ask Vinny answers from OpenAI

### What

- `app/api/ask/route.ts` answers chat questions with OpenAI's Responses
  API and streams plain text back. The prompt is fixed rules, then the
  material (`data/ask.ts`: the `ask_background` document and every
  `ask_answer`), then up to six earlier turns and the question. Questions
  are capped at 500 characters and answers at 700 output tokens, with
  `store: false` so OpenAI keeps nothing.
- The model is `gpt-6.1-terra` by default, chosen for cost (about $1 in and
  $5 out per million tokens, cached input far less); `OPENAI_MODEL`
  overrides it without a code change.
- The chat's suggested questions are now the `ask_answer` documents marked
  as suggested. They answer at once from the approved text, with no
  request. The mock entries in `data/site.ts` are gone; Storybook keeps two
  sample entries in its fixtures.
- The model ends every answer with "Next question: …". The client splits
  it off (`components/ask/split-next.ts`) and offers it first among the
  suggestions: the "infinite FAQ".
- `components/ask/AnswerText.tsx` turns `[label](url)` links in an answer
  into links, and PDF links (the two reports) into download buttons.
  `data/answer-text.ts` writes Prismic rich text in that form.
- The footer FAQ's live region is `aria-busy` while an answer streams, so
  screen readers hear it once, finished.

### Learnings

- The installed OpenAI SDK (7.80) is far newer than older examples; its
  model ids and stream event names came from its own README and types.
- Answering suggested questions locally keeps the most common questions
  free and exact.
- The rules and material lead every request and never change between
  questions, so OpenAI's automatic prompt caching applies.

### Pitfalls

- OpenAI reports account problems (such as "no credits remaining") as an
  event inside a stream that has already started, not as a failed
  request. Returning that stream made Next fail with "failed to pipe
  response". The route now waits for the first words before it answers,
  so these become a 502 with the cause in the server log.
- A monthly spending cap isn't credit: the OpenAI account needs prepaid
  credit before any answer streams.
- The first live test refused the LA story: "never discuss where he
  lives" read as "never say where he's from". The rule now names home
  address or neighborhood, and says the rest of the material is fine.
- A new OpenAI account allows 10,000 tokens a minute, and each question
  sends about 5,300 (rules and material), so the whole site gets about
  two typed questions a minute until the account's usage tier rises.
  Busy moments get the fallback line.
- The starting suggestions had no CliftonStrengths question, and "what
  else can I ask?" never named the reports. The top-five question is now
  marked as suggested, and a rule asks the bot to spread its ideas across
  work, story and the personality reports.
- No rate limit yet (step 4): until then only the OpenAI spending cap
  bounds cost.

---

## 2026-12-21 - Lighter particles on phones

### What

- On the FlightStory page (words mode), phones under 820px now use 1,600
  particles for the headline, down from 2,600. Of those, 700 stay for
  the side field, down from 1,100. Desktop and the home page are
  unchanged.
- The slow-device fallback now steps in below about 35 frames a second
  (an average frame over 28ms), checked from 2.5s in. Before, it waited
  for 16 frames a second, from 5s in. It drops the extra particles and
  shows the real words.

### Learnings

- The old 60ms bar let a phone at 30 frames a second keep all 2,600
  particles and stutter.

### Pitfalls

- The hidden in-app browser runs at a few frames a second, so it always
  takes the slow path now. Judge the full headline on a real phone or a
  visible window.

---

## 2026-12-21 - Ask Vinny: decision and Prismic models

### What

- `docs/plans/ask-vinny-plan.md`: the plan.
  - OpenAI answers from my material, speaking about me.
  - An "Email Vinny" `mailto:` button.
  - FlightStory first.
  - A Telegram handoff stays a later option.
- ADR 010 (`docs/decisions/010-ask-vinny.md`) records it:
  - OpenAI through `/api/ask`
  - all the material in every request (no vector database yet)
  - the material in Prismic
  - a spending cap and a rate limit
- New Prismic models in `customtypes/`:
  - `ask_answer` (repeatable): question, answer, and whether it's a
    suggested question.
  - `ask_background` (single): background the case studies don't cover,
    such as the résumé.
- `prismicio-types.d.ts` regenerated.

### Learnings

- The material is small enough to send whole, so search would only add
  ways to miss a passage. ADR 005's chunk and pgvector pipeline is the
  path if it grows.
- This reverses "FAQ answers stay out of Prismic" from the first Prismic
  build: the AI answers from them now, instead of in place of them.

### Pitfalls

- `prismic` commands need `--task-id` and `--user-intent` (prismic@1.35.0).
- Commit the models before `prismic push`.
  `prismic status` showed: creates 2, updates 0, deletes 0.

---

## 2026-12-21 - Particles keep to the side on the FlightStory page

### What

- `startParticles` takes `aside` (set by `FlightHero/Stage.tsx`). Once
  the headline's words loosen, the field stays in the space right of the
  content column, from `--layout-max-width` and `--layout-gutter`, and
  draws only on the back canvas.
- In that mode the field doesn't widen toward the pointer, gather on
  `data-particles-perch` elements, bounce off `data-particles-avoid`
  ones, or push away from the pointer. Those were what moved particles
  over the content while scrolling.
- The home page (`Hero/Aura.tsx`) is unchanged.

### Learnings

- Measured at 1440px: lit pixels start at x 1268 and the content ends at 1249. At 375px the field is a strip in the 24px gutter. Nothing is
  drawn on the front canvas once scrolled.
- The hero cards reach past the content edge, but their solid
  backgrounds sit above the back canvas, so the field passes behind them.

### Pitfalls

- At widths just above the content column (about 1120px) the side space
  is only the gutter, so the field is a thin strip there too.
- Judge the motion in a normal browser: the hidden in-app pane runs at a
  couple of frames a second.

---

## 2026-12-21 - Link previews for the FlightStory site

### What

- Title "Vinny Nyamu for FlightStory" and a FlightStory description in
  `app/layout.tsx`, with Open Graph and Twitter card tags, and
  `metadataBase` set to `SITE_ORIGIN` (lib/routes.ts).
- Share images, drawn with `ImageResponse` in plain routes and named in
  metadata as `HERO_CARD` and `STEVENS_NOTES_CARD` (lib/og.ts):
  - `app/og/route.tsx`: the hero's stacked headline, its four cards
    (portrait included) and "Vinny Nyamu, for FlightStory". Words come
    from the hero in Prismic. Every page uses it except StevensNotes.
  - `app/og/stevensnotes/route.tsx`: the demo's dark screen, its
    question and the dial.
- Case studies keep their own title and intro on the card, with the
  hero's image (`HERO_CARD`).
- `lib/og.ts` holds the size, colors, fonts and `HERO_CARD`.

### Learnings

- `ImageResponse` reads only inline styles and TTF/OTF fonts, so the
  images can't use Tailwind, the tokens or `next/font`. Fonts come from
  Google Fonts at render time: asked without a browser user agent, it
  answers with TrueType. A face that fails is left out, not fatal.
- It can't draw CSS triangles or read AVIF/WebP: the portrait is asked
  for as a PNG from imgix (`fm=png`).
- In dev the image URLs show localhost whatever `metadataBase` says;
  `og:url` shows the real domain.
- A page that sets `openGraph` replaces its parent's whole card, image
  included, so case studies name `HERO_CARD` again.

### Pitfalls

- `opengraph-image` files ignore `metadataBase` on Vercel previews: Next
  points them at the branch's `*.vercel.app` address, which is behind
  Vercel Authentication (a 302 to its login), so link cards showed no
  image. Plain routes named in metadata resolve against `metadataBase`
  (`https://flightstory.vinnybuilds.com/og`). Check the live tags after a
  deploy, not only in dev, where image URLs always show localhost.
- Case-study cards show their intro as text under the image, so a
  placeholder intro shows there too until it's filled in.

---

## 2026-12-21 - Ship opens StevensNotes on its own page

### What

- The Ship step's button no longer goes full screen. It's a
  `CaseStudyLink` to `/stevensnotes`, so StevensNotes opens over the page
  with the curtain transition, like a case study, and Close, Esc and Back
  return to the brief.
- `StevensNotesPage` shows the live demo filling the screen, under a strip
  with the brief's footnote and room for the Close button. The site
  layout adds it to the overlay's entries; `app/stevensnotes` serves it at
  its own address with a "Back to the brief" link.
- Removed the full-screen state, its `.full` styles and `CollapseIcon`.

### Learnings

- Any page can open through the case-study overlay: give the provider an
  entry (address, title, transition, content) and a route for direct
  visits.

### Pitfalls

- In a hidden browser pane frames drop to about two a second and GSAP
  caps each step, so a transition can look stuck there. Judge timing only
  with the page on screen.
- The demo on its own page starts fresh: a question asked in the brief's
  window doesn't carry over.

---

## 2026-12-21 - FlightStory hero text fades in again

### What

- The text under the FlightStory headline now plays on load as in the v3
  hero: the sentence rises word by word (`RevealText`, base 2, step 1.2),
  then the lede, buttons and location fade up (blocks 6, 7, 8). The
  `.below` grid is the `Reveal` root.

### Learnings

- Section titles already reveal through `Section.Title`; only
  `FlightHero` had been built without `Reveal`, so its text just appeared.

### Pitfalls

- A title scrolled past in one jump (no frame in view) stays hidden until
  it's scrolled back into view. Same as v3.

---

## 2026-12-21 - Header nav fits mid-width screens; Ship opens full screen

### What

- New `wide` breakpoint (68rem) in `tailwind.css` and `_variables.scss`.
  Between the mobile menu (51.25rem) and `wide`, the nav leaves out Role
  and Lab (`wideOnly` on their `NavigationItem`) and the brand suffix
  "for FlightStory". Their shortcut keys still work.
- On the Ship step, a button at the right of the window's address bar
  opens the live demo full screen. `MockWindow` takes an optional
  `action` for it; `ExpandIcon` and `CollapseIcon` are new in `Icon`.

### Learnings

- The full row needs about 1020px; without Role and Lab it still needs
  about 870px, so the suffix has to go too for the row to fit at 820px.
- Full screen uses the Fullscreen API where it exists and falls back to a
  fixed layer over the page (iPhone, embedded browsers). The layer sits at
  z-index 100: over the FAQ launcher (60), under the cursor (200).

### Pitfalls

- `requestFullscreen` needs a real click. Called from a script or refused
  by the browser, it rejects and the fallback layer stays, so Esc has to
  close that layer by hand.

---

## 2026-12-21 - FlightStory page checked against the final artifact

### What

- Compared every section of the live page with the artifact. Role,
  Culture, Lab and Story already matched.
- The footer heading lives in `site.ts`, so it changed in code: "Bring an
  idea. Let’s build it this week.", cycling build, test, launch, ship.
- Copy drift went into a Prismic release: the LAB card, the hero's "See a
  Monday brief" and "Los Angeles, CA", the Why FlightStory quote and eras
  (Issa Rae replaces Hearst), the new Now line, and Meltwater's intro and
  scope.

### Learnings

- The artifact's base64 images make its lines huge. Read the markup and
  scripts with small offsets and skip the image lines.

### Pitfalls

- The Meltwater project document is shared, so its new intro and scope
  also reach any page that reads that project.

---

## 2026-12-21 - FlightStory highlights get their own pages

### What

- Meltwater's highlights (FS Projects) now open as case studies, in the
  overlay from their cards and at `/work/<slug>` on their own. The
  eyebrow is the parent project's title, the highlight's scene sits
  beside the title (a new `highlight` media kind), and the sections come
  from the FS Project's slices.
- `toCaseStudies` reads `flightStory.highlights` when the content has
  them, so the Storybook fixture without them still works.

### Pitfalls

- The cards already linked to `/work/<slug>`, which 404'd until the
  highlights joined the case-study list and `generateStaticParams`.

## 2026-12-21 - The Monday brief builds StevensNotes

### What

- The design merged the brief and the concept: the Monday brief now takes
  one imagined note ("Put my DOAC notes online…") and builds StevensNotes
  in five steps: Understand, Envision, Build, Ship, Learn. The three
  sample briefs (`briefs.ts`, `BriefArt.tsx`) are gone.
- StevensNotes (with `Dial` and `notes.ts`) moved from `Concept/` into
  `Brief/`. The brief drives it through a `NotesHandle` ref: a wireframe
  still on Envision (`data-mode="sketch"`), its parts named on Build
  (QuestionBox, AnswerWithSources, TopicDial), and live on Ship, where it
  types its question by itself the first time unless the visitor got
  there first. It reports each search, and the systems strip under the
  window (Search, Answer, CRM, Warehouse) picks it up one by one.
- The brief's fixture (note, steps, questions, a week's numbers, the
  systems' lines) is in `Brief/brief.ts`.
- `#play` is now the lab: a title, a line and the side projects
  (`Lab/`, was `Concept/`). The nav says Lab instead of Next.
- Content: `fs_concept` now feeds two things, with no model change:
  `pitch` (name and intro, shown beside the note in the brief) and `lab`
  (title, and its intro from `side_projects_title`). The plan rows and
  disclaimer are no longer read.

### Learnings

- Writing the dial's count per frame through its text node's `nodeValue`
  (not `textContent`) keeps the node React rendered, so React's next
  update still lands.
- The design's AI answers for open questions use its own runtime; here
  unmatched questions fall back to the keyword match and say so.

### Pitfalls

- The React compiler lint rejects setting state from an effect, so the
  brief tells the demo to preview or play from its own step changes
  instead of the demo reacting to a `mode` prop.
- The copy in Prismic still reads as the old design until it's updated:
  the brief intro and footnote, the pitch (drop the bold "StevensNotes"
  that leads it, add the link to the lab), and the lab's title and line.

## 2026-12-21 - FlightStory Brief and Hero

### What

- The Monday brief: pick one of three sample briefs and step from
  Steven's bullet points to first questions, a wireframe, named parts, a
  live page whose form reports to payments, CRM, email and the warehouse,
  then a week of results with a keep-or-drop call. It plays itself up to
  the live page once in view, until the visitor takes over. The sample
  data stays in code.
- `FlightHero` replaces the hero on this page: the headline as giant
  staggered type with a last word that changes on click, four cards that
  float, drift with the pointer and scroll, and jump to sections, then the
  intro, two calls to action and the location. The original `Hero` stays
  for its stories.
- The headline's words start as particles: `startParticles` gained a words
  mode instead of a second engine, so the atoms and the home hero's orb share
  one field that streams to the right edge on scroll.
- The nav follows the design (Home, Brief, Work, Role, Next, Story) and the
  logo reads "for FlightStory" on wide screens.
- `MockWindow` is the shared browser frame for the brief and StevensNotes.
- The slice simulator draws every FlightStory section.

### Learnings

- The hero sizes everything from one unit, `--z`, so the type and cards
  scale together.

### Pitfalls

- Tailwind's `before:` utilities give the element a `::before` box, which
  becomes a grid item; the brief's part names are real elements instead.

## 2026-12-21 - FlightStory Sections

### What

- Built Why FlightStory (quote and tilted era cards), Role (posting lines
  beside where they were done), Culture (answers behind paper walls that
  tear open) and the StevensNotes concept (a working demo in a mock window
  with a topic dial, the plan, then side projects).
- Meltwater's row in Work shows its four highlights, with pixel-art scenes
  converted from the design, in place of screenshots.
- `RichText` renders Prismic rich text and shows "TODO:" copy in the
  design's dashed placeholder box.
- The side project card moved into `Play/SideProjectCard.tsx` so Play and
  the concept share it.
- The demo is set in Anton and Host Grotesk, as on steven.com, loaded with
  `next/font` (not preloaded) as `font-poster` and `font-grotesk`.

### Learnings

- The highlight SVGs reuse PixelArt's frame and stepped animations, so
  their classes map straight onto `PixelArt.module.scss`.
- The dial's spin writes the ring's transform directly from a ref, so the
  demo doesn't re-render every frame.

### Pitfalls

- The paper wall hides the original sheet instead of removing it; React
  still owns that node until the wall unmounts.
- Global `h3` styles set the serif; headings meant to be sans need
  `font-sans`.

## 2026-12-21 - FlightStory Loader

**What:** `getPortfolioContent` now reads the `flightstory` single instead of `homepage` and returns `FlightStoryContent`: the shared sections plus `flightStory` (hero, why, brief, highlights, role, culture, concept). `data/flightstory.ts` maps the `fs_` slices, follows FS Project links into highlights, and passes About and FAQ through `toHome`. `fs_project` was added to the linked types. Rich text fields become `RichParagraph`s (text plus bold, italic and link spans), so components still never see Prismic fields. The slice simulator now takes FlightStory slices; Why, Brief, Role, Culture and Concept draw nothing until their components exist.

**Learnings:** Reusing `toHome` for the shared slices avoided copying the About and FAQ mapping. Mock content lives in the "FlightStory launch" release, so until it is published the page falls back to empty sections.

**Pitfalls:** The old `hero`, `work` and `play` Home slices no longer render on this branch. Internal page links (`#brief`, `#lab`) were left out of the rich text, because Prismic web links expect URLs.

---

## 2026-12-21 - FlightStory Page Models

**What:** The `flightstory` branch gets its own Prismic models for a one-off version of the site at flightstory.vinnybuilds.com. `flightstory` is a single page type that replaces Home on this branch. Its slices are prefixed `fs_` (Hero, Why FlightStory, Monday brief, Work, Role, Culture, What we could build next), followed by the shared About and FAQ. `fs_project` holds the four Meltwater highlights, each shown under its parent Project. The demos' sample data (briefs, StevensNotes notes) stays in code.

**Learnings:** Separate, prefixed models keep the two branches apart. A plain `prismic push` only creates and updates, so pushing from `v3` never removes the FlightStory models, and nothing shared was changed.

**Pitfalls:**

- Running `prismic pull` on this branch before its models are pushed deletes them locally.
- The hero cards store only the section they link to; the picture comes from that section in code.

## 2026-12-21 - Current Notes and Inspiration Pages

**What:** Play's bottom row is three matching cards: Current inspiration, Current notes and Current reads. Each lists a few rows and opens its page as a case study (`/inspiration`, `/notes`, `/reading`); each note opens at `/notes/:uid`. The pages' titles and intros come from the Current documents in Prismic. A read with no notes (why, lessons or applying) gets no page and links straight to its link. The case study's book grid became a general list of entries, and inspiration groups render as a new `links` section.

**Learnings:** One "collection" shape (card in Play, case study with entries) covers reads, notes and inspiration, so adding a fourth list is data, not UI.

**Pitfalls:**

- A card with no rows is hidden, so Current notes only appears once a note is published.

## 2026-12-21 - Prismic Is the Only Content Source

**What:** The site no longer falls back to the mock. Content comes from Prismic's Home slices and the documents they link to; the settings, the FAQ chat's lines and its answers stay in `data/site.ts` until the AI FAQ. A section without a slice renders empty, and the featured side project's panel is hidden when Play picks none. The mock moved to `stories/fixtures.ts` for Storybook only.

**Learnings:** Backups belong only where an empty value breaks the layout (the headline's word tuple, the featured panel). Field-level backups would hide unfilled content and stop an editor from clearing a field on purpose.

**Pitfalls:**

- Documents published before the remodel used the old types; the migration read them from Prismic, not from the mock, so editor changes (the portrait) carried over.

## 2026-12-21 - Prismic Model Follows the Page

**What:** The Prismic model now mirrors the page. Home is a page type made of Hero, Work, Play, About and FAQ slices; Work and Play link to Project and Side project pages with content relationships, in the order listed, and Play picks the featured side project and links the Current reads, Current notes and Current inspiration pages. Read and Note are page types of their own. Globals holds only the contact button's text; the other settings and the FAQ chat's fixed lines are back in code (`data/site.ts`). `/slice-simulator` draws edited slices with the site's own components for the Page Builder's live previews.

**Learnings:** Model the page the editor sees, section by section, not the data types behind it. Content relationships give ordering for free, and page types get live previews.

**Pitfalls:**

- Destructuring `slice.primary` before a `switch` on `slice_type` loses TypeScript's narrowing; read `slice.primary` inside each case.
- Regenerating models from a script overwrites a slice's `imageUrl`; keep the screenshot links (restore them from git) when a slice itself doesn't change.

## 2026-12-21 - Content From Prismic

**What:** The site reads its content from the Prismic repository `u9hlwc49`. The models live in `apps/web/customtypes/` and `src/slices/` and are pushed with the `prismic` CLI. `data/prismic.ts` maps documents to `types/content.ts`, so components never see Prismic's fields. A type with no published documents still shows the mock. Drafts preview through `api/preview`, and publishing clears the `prismic` cache tag through `api/revalidate`. FAQ answers stay out of Prismic because the AI FAQ will answer them.

**Learnings:** Prismic now models types with its `prismic` CLI and the web Type Builder; Slice Machine is the old path. `prismic status` checks local models against the repository, and `prismic gen types` writes `prismicio-types.d.ts`, which `Content.*` types come from.

**Pitfalls:**

- `prismic init` adds a demo `src/app/page.tsx` that clashes with `(site)/page.tsx`; use `--no-setup` and delete anything it still adds. New repositories start with a demo `homepage` type and three demo slices.
- Commit model changes before `prismic push`; it checks git. Deleting a remote model needs `--force`.
- Slice commands (`slice edit-variation` and others) regenerate `src/slices/index.ts`, which imports slice components this site doesn't have. Delete it; the mapper renders slices, not `<SliceZone>`.
- The starter Home document predates our model, so Prismic omits the fields it never stored. The mapper treats missing lists and selects as empty.
- Repeatable types have no order field, so lists come in the order Prismic returns them.

## 2026-12-21 - New Site Becomes the Homepage

**What:** The portfolio moved from `/rebuild` to `/`, with case studies at `/work/…` and reading notes at `/reading/…`. `/rebuild` links redirect there. The old homepage, its components, stories, stylesheets and tokens are gone. The site is "Vinny Builds", with the design's ball as its tab icon and its 404 page. The whole site stays noindex until the content is real.

**Learnings:** `robots.txt` must not disallow pages that rely on a noindex tag: a crawler that can't fetch a page never sees the tag, and may still list the URL.

**Pitfalls:**

- In the root layout, import `tailwind.css` before any component. The first stylesheet to name a cascade layer fixes the order, so a component module loaded first put `components` below Tailwind's reset, and every module rule lost to it.
- Next loads the next page in full when you leave its root 404, so a client-side transition can't carry over. The 404's links play an exit first instead.
- `routes.ts` is the one place that knows the paths; tests still spell them out.

## 2026-12-21 - Review Fixes

**What:** Tablets get the hamburger menu; a skip link and a switch for the single-key shortcuts; the particles rest behind case studies and hold still under reduced motion; package versions are pinned.

**Learnings:**

- `scrollIntoView({ behavior: 'smooth' })` ignores the page's reduced-motion override. Leave `behavior` out and it follows the CSS `scroll-behavior`.
- `RevealText` no longer keeps a hidden copy for screen readers. Words split into inline-block spans read as one string as long as real spaces sit between them.

**Pitfalls:** The CSS compiler drops `translate` when `transform: none` follows it in the same rule.

## 2026-12-09 - Long Class Lists

**What:** Class lists over 100 characters moved into SCSS modules, and `classnames.test.ts` now fails on new ones ([ADR 008](decisions/008-translating-the-design.md)).

**Pitfalls:** `transition-[transform]` doesn't animate Tailwind's `translate-*`, which sets the separate `translate` property. Hover lifts written that way jumped instead of gliding; in a module, `transform` animates.

## 2026-12-09 - Phone Menu, Cursor And Design Gaps

**What:** A glass hamburger menu on phones, the design's custom cursor, section titles that reveal on scroll, and fixes from comparing the rebuild with the design.

**Learnings:**

- `backdrop-filter` inside an element that has its own sees only that element, not the page. The phone menu is a native popover because popovers draw in the top layer, outside the blurred header.
- The design's muted grays pass contrast on the page and cards, but not at reduced opacity or on gray fills. The old homepage keeps its stronger grays (`_legacy.scss`).

**Pitfalls:** An author `display` value on a popover overrides the browser rule that hides it while closed.

## 2026-12-09 - Chat Button

**What:** A floating chat button that flies into the footer FAQ as it scrolls into view, and back once it's off screen. Both hold one conversation (`components/ask/`).

**Learnings:**

- Fixed-position elements go in `CaseStudyProvider`'s `floating` prop, not in the page. Case-study transitions transform the page, and a transform carries its fixed descendants along.
- The button returns only once the FAQ is fully off screen. The design returns it sooner, which wipes color over an answer someone may be reading.
- The FAQ and chat window show the same answers, so only the FAQ is a live region; otherwise screen readers hear each one twice.

**Pitfalls:** Playwright's `getByRole` finds elements inside `inert`. To test that something is out of reach, check that it can't take focus.

## 2026-12-09 - Case-Study Overlay

**What:** Case-study pages, the overlay that opens them from a card, and the design's 11 page transitions. Decision: [ADR 009](decisions/009-case-study-overlay.md).

**Learnings:**

- A screen reader (and Playwright's `getByRole`) can't see the overlay while its panel is `visibility: hidden`, so "dialog gone" in a test can mean "still closing".
- Moving focus belongs to every arrival, not just the first open: turning around mid-close also arrives.

**Pitfalls:** `pnpm test:e2e` runs a production build unless a server already answers on 127.0.0.1:3000. Set `PLAYWRIGHT_TEST_BASE_URL` to use the dev server.

## 2026-10-01 - Storybook CSS Isolation

**What:** Corrected cross-component style collisions in Storybook and standardized light-first, deliberately framed component previews.

**Decisions made:**

- Component-owned selectors are rooted beneath each component's unique class, with direct-child combinators where ownership is structural.
- Storybook opens in the light theme while retaining toolbar switching and browser coverage for both themes.
- Compact controls use Storybook's centered layout; foundation, card, and responsive layout specimens use one shared story-only frame.

**Learnings:** `@storybook-astro/framework` 1.12.0 injects raw Astro style blocks globally in development and static builds. Astro scope attributes remain in rendered markup, but the injected selectors do not include the matching scope qualifier.

**Pitfalls:** Broad selectors such as `ul`, `header > p`, and `svg` can silently affect unrelated stories after their modules load. The failure depends on accumulated iframe styles, so individual component checks are insufficient without cross-story visual validation. Component browser scripts needed by a static Storybook build must be inline; otherwise this adapter can emit absolute local source URLs that fail after deployment.

## 2026-09-30 - Storybook Design Foundation

**What:** Implemented the responsive Astro shell, self-hosted Figtree, design tokens, semantic primitives, granular Storybook catalog, ESLint, and browser-backed accessibility tests.

**Decisions made:**

- Storybook renders production Astro components and consumes the production CSS token source rather than maintaining a parallel component library.
- The initial catalog is deep but use-driven: foundations, actions, navigation, bento surfaces, responsive layout, and the complete portfolio shell are included; speculative product UI is deferred.
- Buttons, button-styled links, text links, and icon buttons remain separate to preserve native semantics.
- All 47 component stories run in Chromium under both light and dark themes, producing 94 browser cases with Axe failures configured as test failures.
- The community Astro adapter is retained only while it supports current framework majors, static builds, slots, and browser tests.
- Vercel builds from the repository root and publishes `apps/web/dist` through tracked configuration.

**Learnings:**

- Storybook's Astro adapter requires `@storybook/builder-vite` explicitly and does not currently re-export the standard `Meta` and `StoryObj` aliases, so the project provides a small typed bridge over Storybook's internal annotation types.
- Generated `storybook-static` output must be excluded from Astro diagnostics; otherwise local checks inspect bundled addon JavaScript and can exhaust the TypeScript process heap.
- Browser accessibility tests caught an inaccessible compact wordmark, while screenshot review caught a cascade-layer ordering bug that made primary-action text visually disappear. Both testing modes are necessary.

**Pitfalls:** Astro component client scripts used by the adapter must avoid TypeScript-only syntax in the emitted browser block. TypeScript generics and assertions reached the browser untransformed during story tests. The current adapter also leaves Vite and Rolldown handles open long enough for Vitest to print a non-fatal teardown warning, and its successful static build prints a non-fatal internal transport warning; the generated catalog was served and smoke-tested independently to verify both are cleanup noise rather than broken output.

## 2026-09-30 - CI Quality Baseline

**What:** Added the first GitHub Actions workflow for frozen installation, formatting, Astro diagnostics, and production builds.

**Decisions made:**

- CI runs for pushes to `v3` and for pull requests; `master` remains unchanged until the rebuild is promoted.
- CI reads Node from `.nvmrc` and pnpm from the root `packageManager` field so local and hosted checks use the same toolchain.
- The pnpm setup action tracks the maintained v6 release line because it runs actions on Node 24 rather than GitHub's deprecated Node 20 runtime.
- The workflow pins Ubuntu 24.04, has read-only repository permissions, and cancels superseded runs for the same ref.
- Linting and automated tests remain absent until project behavior justifies their dependencies and configuration.

**Learnings:** Installing pnpm before `actions/setup-node` lets the Node action configure the pnpm store cache without duplicating package-manager version declarations.

**Pitfalls:** The workflow intentionally does not validate direct pushes to `master`; add that trigger when the rebuild is ready to merge.

## 2026-09-29 - Clean Foundation And Public History Sanitation

**What:** Removed a private generated design attachment from the public `v3` history, restored it only as an ignored local reference, and replaced the legacy application with a fresh Astro 7 workspace.

**Decisions made:**

- The public repository keeps only a sanitized written design specification.
- The application starts with Astro, modern CSS, Turbo, formatting, and framework checks.
- React, Tailwind, Sass, animation libraries, Sanity, linting, and testing packages remain absent until implemented features require them.
- Node 24 and pnpm 12.6.0 are the initial runtime and package-manager baseline.
- TypeScript 6.0.3 matches the current `@astrojs/check` peer range; TypeScript 7 remains premature for this toolchain.
- `esbuild` is the only approved dependency build in the fresh graph.
- The design foundation precedes Sanity so content-backed slices can build on established visual primitives; dynamic application infrastructure remains future work rather than a launch requirement.

**Learnings:**

- Generated design exports can package unrelated private reference material and must be audited before tracking.
- A clean scaffold is smaller and safer than migrating placeholder code and then removing its dependency graph.

**Pitfalls:** The removed commit can remain accessible through host-side caches after a force push. Request cached-object cleanup from repository support and avoid sharing the obsolete commit URL.

## 2026-09-28 - pnpm Version And Build Policy

**What:** Pinned pnpm 12.6.0 and replaced pnpm's generated build placeholders with an explicit workspace and dependency-build policy.

**Decisions made:**

- `packageManager` pins pnpm 12.6.0 for local development and CI.
- The workspace includes packages under `apps/*`; the repository root remains included automatically.
- Build scripts are allowed only for `@parcel/watcher`, `esbuild`, and `sharp`.

**Learnings:**

- pnpm 12 automatically adds unreviewed build dependencies to `pnpm-workspace.yaml` with `set this to true or false` placeholders.
- Pinning pnpm adds `packageManagerDependencies` to the lockfile. The lockfile must be regenerated once before frozen installs pass.

**Pitfalls:** The existing Astro build succeeds but reports deprecated Sass `@import` rules, stale Browserslist data, and an unused `framer-motion` import. Address these during the monorepo migration and quality baseline rather than coupling them to package-manager configuration.

## 2026-09-28 - Portfolio v3 Governance Reset

**What:** Replaced the previous ADR set with decisions that describe the Astro, Sanity, and Vercel rebuild, then aligned the roadmap, execution plan, and contributor conventions.

**Decisions made:**

- Old Payload, Docker, and Droplet ADRs were removed rather than retained as implementation constraints.
- The active ADR set now covers application architecture, the v3 design system, Sanity content, Vercel delivery, and deferred dynamic services.
- The repository will use a pnpm/Turborepo structure with `apps/web` and `apps/studio`.
- Static generation remains the default; Vercel Functions, managed PostgreSQL, and workers are introduced only for concrete dynamic requirements.

**Learnings:**

- Architecture decisions also existed implicitly in contributor conventions, so replacing ADRs alone would have left conflicting instructions.
- Deferring provider choices for future services keeps the initial release focused without blocking a path to RAG or authenticated features.

**Pitfalls:** The current repository still uses the pre-monorepo root layout. Paths documented for `apps/web` and `apps/studio` become executable conventions during the next implementation phase.

## 2026-02-09 — Roadmap and ADR Alignment

**What:** Aligned roadmap and ADRs with the updated governance location, deferred AI/tags into a future features ADR, and revised the design system ADR to match the iOS bento direction.

**Decisions made:**

- Roadmap now points to `docs/agents.md` and `docs/decisions/`.
- AI/embeddings and tags moved to a deferred ADR to keep v3 scope focused.
- Design system ADR updated to the iOS-style bento direction inspired by `nevflynn.com`.

**Learnings:**

- Current ADRs included AI/embedding scope that wasn't in the roadmap; separating future scope keeps planning cleaner.

**Pitfalls:** None.

## 2025-02-09 — Phase 0 Governance Setup

**What:** Created `agents.md`, six ADRs, and this log file as the Phase 0 governance foundation.

**Decisions made:**

- Adapted workplace agent guidelines for solo project use (plan-before-execute, ask-before-deciding, iterative steps).
- Established commit conventions: conventional commits, never reference AI tooling, always explain _why_.
- Documented existing design system tokens by auditing `variables.scss`, `tailwind.config.mjs`, and component styles.

**Learnings:**

- The Inter font is imported in both `reset.scss` and `global.scss` — duplicate import to clean up in Phase 1.
- `@sanity/client` and `@sanity/image-url` are in `package.json` but completely unused. Remove during CMS migration.
- Design tokens are split across SCSS variables and Tailwind config with no single source of truth. Consolidation is deferred but tracked.

**Pitfalls:** None yet — this is the foundation. The risk is over-governing a solo project. Keep governance lightweight; add process only when it prevents a real problem.

# 2026-12-07 - Next.js and Prismic architecture migration

**What:** Replaced Astro with the Next.js App Router, migrated the production
shell and core Storybook stories to React, and added a Prismic client foundation
with protected cache revalidation.

**Decisions:**

- Public pages remain statically generated while Route Handlers provide bounded
  backend capabilities.
- React Server Components are the default; Client Components are introduced
  only for browser interactions.
- Prismic publishing revalidates Next.js caches instead of triggering full
  deployments.
- Storybook uses the official Next.js Vite framework.

**Learnings:** Next.js preserves static delivery while adding routing, layouts,
caching, webhooks, and future cron endpoints within one application.

**Pitfalls:** Playwright browsers may need reinstalling after dependency
updates. Content tooling must follow the current Prismic CLI and hosted Type
Builder workflow rather than deprecated local tooling.

# 2026-12-07 - Styling and production promotion foundations

**What:** Added SCSS foundations and Tailwind utilities, documented the styling
boundary, and established `master` to `prod` as the only production promotion
path.

**Decisions:**

- SCSS owns tokens, themes, functions, mixins, responsive rules, and reusable
  component styling.
- Tailwind runs through a separate CSS entry point and is reserved for localized
  utilities.
- Both styling systems consume shared runtime CSS custom properties.
- `prod` is the live Vercel branch; only `master` may promote into it.

**Learnings:** Keeping Tailwind and Sass in separate entry points avoids asking
Sass to preprocess Tailwind-specific directives while preserving Next.js'
supported pipelines for both tools.

**Pitfalls:** The merge-direction workflow provides a required status check but
does not itself configure GitHub branch protection. Repository rulesets must
require that check alongside CI and Vercel.

# 2026-12-07 - Final design reference sanitation

**What:** Sanitized the tracked final design artifact, isolated the duplicate
implementation study, documented candidate content and asset provenance, and
updated the canonical visual specification to match the approved editorial
portfolio direction.

**Decisions:**

- `Portfolio_final.html` remains tracked as a visual reference but is excluded
  from the application bundle.
- `vinnycodes/` remains an ignored local implementation study.
- The candidate FAQ uses deterministic mock entries with no external model
  provider.
- Candidate images remain blocked until ownership and intended use are
  confirmed.
- Prismic work will use the current hosted Type Builder and CLI rather than
  deprecated local modeling packages.

**Learnings:** The generated artifact combines useful visual choreography with
platform runtime calls and large embedded assets. Sanitizing the reference
before implementation prevents those dependencies from leaking into the
production architecture.

**Pitfalls:** Removing a direct provider integration is insufficient when
deprecated tooling introduces the same provider transitively. Dependency-lock
verification is part of the sanitation gate.

# 2026-12-07 - Content and Storybook foundations

**What:** Added CMS-neutral portfolio content contracts, typed mock content,
optimized Instrument Serif and Inter Tight fonts, refreshed theme tokens, and
established a portfolio-branded Storybook documentation system.

**Decisions:**

- Presentation components will consume application content contracts rather
  than Prismic response types.
- Mock and verified content carry explicit review status.
- Storybook records the rebuild narrative and design standards before page
  integration.
- Vibe informs documentation structure only; no external component library or
  repository fork is used.

**Learnings:** Storybook 10 exposes MDX blocks through
`@storybook/addon-docs/blocks`; relying on the older standalone blocks package
is incompatible with the installed major.

**Pitfalls:** Production fonts must be applied explicitly to Storybook's preview
document so foundation specimens and application rendering use the same font
variables.

# 2026-12-07 - Header, hero, and executable contrast

**What:** Extended project contracts for case-study, external, and archived
work; built the new static Header and Hero; added responsive content-state
stories; and introduced executable contrast documentation backed by unit tests.

**Decisions:**

- Historical work uses a discriminated project presentation type instead of
  empty case-study fields or loosely related booleans.
- Header and Hero remain Server Components until active navigation, theme
  controls, or word swapping justify focused client boundaries.
- Contrast history is documented with swatches and calculated ratios so known
  failing colors are never rendered as inaccessible text.
- Legacy stories remain temporarily available under an explicit Legacy group.
- Unit and Storybook browser suites run together through the workspace test
  command.

**Learnings:** Accessibility tests validate documentation components too;
visual swatches with accessible names require an appropriate semantic role.

**Pitfalls:** The Node 26 baseline removed `.nvmrc`, so GitHub Actions must use
the package engine directly rather than referencing the deleted file. Current
Storybook tooling emits an upstream Node deprecation warning while still
building and testing successfully.

# 2026-12-07 - Unlisted rebuild integration route

**What:** Added an unlisted rebuild route for live integration review, layered
search-engine exclusions, a composed page story, and the first dedicated
Playwright end-to-end journey.

**Decisions:**

- The production homepage remains unchanged while new sections compose under a
  separate route.
- The route is intentionally unlisted, not authenticated; knowing its URL is
  sufficient for review.
- Search exclusion uses route metadata, an `X-Robots-Tag` response header, and
  `robots.txt`.
- End-to-end tests verify direct rendering, non-linking from the homepage, and
  every indexing protection.

**Learnings:** Metadata alone is not the complete exclusion contract. Testing
the rendered tag, HTTP response, robots policy, and absence of links makes the
intent executable.

**Pitfalls:** An unlisted route is not private. Sensitive or unpublished
content still requires authenticated deployment or route protection.

# 2026-12-07 - Rebuild layout and breakpoint alignment

**What:** Simplified the rebuild route around Next.js layout ownership, added
the initial shared Footer, and aligned Storybook review widths with the approved
design breakpoints.

**Decisions:**

- The root layout owns fonts and global application foundations.
- The nested rebuild layout owns the preview site's Header, main landmark, and
  Footer.
- Route files compose route-specific sections directly; a production page
  wrapper is introduced only when multiple routes genuinely reuse it.
- The active design uses `520px` and `820px` boundaries. Additional breakpoint
  values are explicitly isolated to Legacy components.
- Storybook distinguishes representative widths from exact before/after
  breakpoint review widths.

**Learnings:** Page-level Storybook compositions can remain story-only
components, avoiding production abstractions created solely for documentation.

**Pitfalls:** Shared content is read by both a nested layout and its page.
Wrapping the CMS-neutral loader with React cache preserves clear ownership while
deduplicating the request during one server render.
