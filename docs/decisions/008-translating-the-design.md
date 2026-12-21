# 008 - Translating the Design

**Date:** 2026-12-08
**Status:** Accepted

## Context

`Portfolio_final.html` is the approved design and must be matched 1:1. Its
source is a generated prototype: flat global selectors, repeated values,
overrides stacked on overrides, and long inline scripts. Copying that code
brought its bloat with it, and the Tailwind/SCSS split in ADR 002 ("SCSS for
system behavior, Tailwind for local composition") was too vague to apply
consistently, so styles drifted between the two.

## Decision

### Translating the mockup

1. **Match the output, not the source.** Match what is seen and experienced
   (size, spacing, color, motion, behavior), measured in the browser. Never
   port the design's selectors, structure, or workarounds.
2. **Simplest code wins.** If our tokens, `prtfo-*` roles, or components
   produce the same result with less code, use them, even when the design
   does it differently.
3. **Values go through tokens.**
   - A design value equal to a Tailwind default uses the default.
   - A custom value used more than once becomes a token in `tailwind.css`
     `@theme` (or `_themes.scss` when it is not a Tailwind namespace).
   - A custom value used once is an arbitrary value in the markup.
4. **No extrapolation.** Do not add hover states, behavior, or variants the
   design does not have.
5. **Deliberate deviations only.** Departing from the design is allowed for
   accessibility, performance, or an explicit product decision. Record each
   one in the component's JSDoc or the commit message.
6. **Verify by rendering.** Compare computed styles and screenshots on the
   running dev server, not by reading the design's CSS.

### Tailwind or SCSS

Rule of thumb: **if it fits comfortably in one `className`, it is Tailwind.**
A module class exists only for something Tailwind cannot say cleanly.

"Comfortably" means **100 characters**. A longer list moves into a module,
leaving only its text utilities behind; splitting it across `cn()` arguments
doesn't count. `src/styles/classnames.test.ts` fails on longer ones.

| Tailwind (in markup)                                                                              | SCSS module (`@layer components`)                                                    |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Single-purpose styles: spacing, size, position, z-index, flex/grid basics, color                  | Styles that only work as a unit: glows, tooltips with hover bridges, icon crossfades |
| Text: `prtfo-*` roles and text utilities (never text properties in modules)                       | Pseudo-elements, child/sibling selectors, `@keyframes`, `@supports`                  |
| State and JS-driven changes: `hover:`, `aria-expanded:`, `data-[…]:`, classes toggled with `cn()` | Responsive changes that restructure several properties at once                       |
| Simple responsive changes: `max-layout:grid-cols-1`                                               |                                                                                      |
| Tokens through their Tailwind names (`text-display`, `rounded-card`)                              | Tokens through `var()`; the same names, never raw values                             |

Every module wraps its rules in `@layer components`. The site declares
`@layer theme, base, components, utilities;` once, so Tailwind utilities
passed through `className` always override module styles; unlayered CSS would
beat every layer and break that.

## Consequences

### Positive

- One written test decides where a style lives, so reviews can check it.
- Components read top to bottom in their markup; modules stay short and hold
  only the hard parts.
- The design is matched without inheriting its code.

### Negative

- Matching by measurement takes more browser verification than copying CSS.
- Some styles move from markup to a module only because their list grew,
  which splits a component's look across two files.

Refines ADR 002's styling ownership boundary.
