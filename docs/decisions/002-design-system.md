# 002 - Portfolio v3 Design System

**Date:** 2026-12-07
**Status:** Accepted

## Context

Portfolio v3 needs a distinctive interface that demonstrates frontend craft without inheriting generated code or undocumented tokens from design experiments. The reference design establishes a dark bento composition, expressive typography, dense information cards, and restrained tactile motion.

## Decision

Use `docs/design/v3-reference.md` as the canonical visual specification. Recreate approved behavior with maintainable React components and standards-based web APIs.

Use the following design direction:

- Dark, layered bento surfaces with clear visual hierarchy.
- Instrument Serif (display) and Inter Tight (body), loaded through `next/font`.
- Explicit tokens for color, typography, spacing, radii, shadows, and motion.
- SCSS variables, functions, mixins, and partials for tokens, themes, responsive
  behavior, and reusable component styling.
- Tailwind CSS for localized utility adjustments that do not justify a reusable
  selector.
- Separate SCSS and Tailwind entry points that share runtime CSS custom
  properties rather than duplicate brand tokens.
- Storybook as the executable design-system workspace for foundations, production primitives, responsive states, and accessibility contracts.
- Browser-backed Storybook tests in both themes, with automated accessibility violations treated as failures.
- Prefer SCSS for system behavior and Tailwind for local composition; do not
  reproduce the same component styling in both. ADR 008 defines the exact
  boundary.
- Responsive layouts designed for mobile and desktop rather than scaled from one fixed canvas.
- Restrained interaction feedback with reduced-motion alternatives.

Do not ship generated reference scripts, remote design assets, internal materials, or fonts without confirmed usage rights. Reuse existing portfolio assets only after reviewing their relevance and provenance.

Interactive elements must use semantic controls, visible focus states, keyboard support, and sufficient contrast.

## Consequences

### Positive

- The implementation preserves the reference's visual identity without depending on generated code.
- Central tokens make visual changes deliberate and consistent.
- Mixins and functions provide consistent responsive behavior.
- Tailwind keeps small component-level adjustments close to their markup.
- Accessibility and responsive behavior are design requirements rather than cleanup tasks.
- Component documentation and production rendering consume the same React components and CSS tokens.

### Negative

- Recreating the reference faithfully takes longer than embedding or copying its output.
- Complex interactions may eventually justify a client UI integration, but that decision is deferred until the interaction exists.
- Motion and layered effects require performance testing on lower-powered devices.
- Maintaining two styling tools requires a strict ownership boundary.
- Next.js, Tailwind, Sass, and Storybook upgrades require compatibility checks.
