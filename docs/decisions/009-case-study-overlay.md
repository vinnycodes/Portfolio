# 009 - Case-Study Overlay

**Date:** 2026-12-09
**Status:** Accepted

## Context

The design opens case studies over the portfolio, with a different page
transition per card. Case studies also need to be real, shareable pages that
work without JavaScript. Next.js intercepting routes can show a route as an
overlay, but the router removes it as soon as the visitor goes back, before a
closing animation can play.

## Decision

- Every case study is a server-rendered page. Cards are ordinary links to it.
- On the portfolio page, `CaseStudyProvider` turns a plain click into an
  overlay and changes the address with `history.pushState`, which Next.js
  supports. Close, Escape and Back all go through browser history, so the
  closing animation always runs.
- Each transition is a function of one progress number (0 to 1). GSAP moves
  that number. Closing plays it backwards, and Back or Forward partway
  through turns it around.
- The overlay makes the page behind it `inert` instead of using `<dialog>`:
  `peel` draws the page above the case study, which a top-layer dialog
  doesn't allow.
- Under reduced motion every transition becomes a short fade. The design has
  no equivalent.

## Consequences

- All case studies are sent with the portfolio page. Fine for a handful of
  short ones; load them on demand if they grow.
- GSAP and the transitions load only when a visitor hovers, focuses or clicks
  a card.
- A new transition is one entry in `transitions.ts` and one name in
  `types/content.ts`.
