# 007 - Compound Components

**Date:** 2026-12-07
**Status:** Accepted

## Context

Sections and cards repeat the same structure with different content. Prop-heavy
components (`title`, `eyebrow`, `footer` props) grow a new prop for every
variation, and copied markup drifts. We need one composition standard that works
with React Server Components.

Reference: Vercel Academy, _Compound Components and Advanced Composition_
(shadcn/ui course).

## Decision

Use the `Name.Root` object form for every compound component.

```tsx
<Card.Root span="wide">
  <Card.Header>
    <Card.Badge>Live</Card.Badge>
    <Card.Title>Title</Card.Title>
  </Card.Header>
  <Card.Body>…</Card.Body>
</Card.Root>
```

### Rules

1. **Structure.** One folder per component: the component itself is
   `Card/index.tsx` (no separate re-export file), with `Card/Card.module.scss`
   and any private parts beside it. The module exports one object
   (`export const Card = { Root, Header, … }`), never a default export.
2. **Root is a part.** Parts are separate function declarations collected into the
   object. We do not attach parts to the root function (`Modal.Header = …`):
   a Server Component cannot read properties of a `'use client'` component, so
   that form breaks as soon as a compound needs state.
3. **displayName.** Every part sets `displayName = 'Card.Header'` etc.
4. **Props.** Each part accepts `children`, `className`, and the native props of
   the element it renders (`ComponentProps<'div'>`). `className` is destructured
   and merged with `cn()` before the rest are spread.
5. **Variants.** Variants are typed string unions exposed as `data-*`
   attributes and styled in the module (`&[data-span='wide']`). No `cva`.
6. **State.** Shared state lives in the Root, in context, read through a
   `useXContext()` hook that throws outside the Root. Only compounds that need
   state are `'use client'`; the rest stay Server Components.
7. **When not to.** Components that render one fixed layout from data (Hero,
   Footer, Header) stay plain components built from compounds.
8. **Storybook.** Every compound has stories for its default composition, each
   variant, long content and missing optional parts.

## Consequences

- Page and section code reads as structure, not configuration.
- Adding a variation means composing parts, not adding props.
- Slightly more verbose call sites than prop-driven components.
