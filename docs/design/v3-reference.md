# Portfolio v3 Design Reference

## Purpose

This document is the canonical, tracked visual specification for Portfolio v3.
It captures approved intent from local design artifacts without carrying their
generated markup, scripts, embedded assets, or platform-specific integrations
into production.

## Source references

- Tracked visual artifact: `Portfolio_final.html` (reference only; excluded from
  the application bundle)
- Local implementation study: `vinnycodes/` (ignored)
- Card-expansion direction:
  [Codrops SVG clip-path expansion](https://tympanus.net/codrops/2015/06/18/card-expansion-effect-svg-clippath/)
- Page Transition direction:
  [Interlude Astro Page Transitions](https://tympanus.net/codrops/2026/10/07/interlude-astro-page-transitions/)
- Text-reveal direction:
  [Codrops staggered text reveals](https://tympanus.net/codrops/2020/06/17/making-stagger-reveal-animations-for-text/)

No public Figma file is currently linked. This specification takes precedence
over generated reference code.

## Experience direction

- Editorial portfolio that moves through Home, Work, Play, About, and Contact.
- Light and dark themes with warm neutral and near-black canvases.
- Serif-led display typography paired with a compact sans serif.
- Large, confident headings with restrained supporting copy.
- Work shown through project narratives and layered screenshots.
- Play combines experiments, reading, interests, and visual illustrations.
- Motion supports hierarchy and flow without becoming necessary for
  comprehension.

## Typography

- Display: Instrument Serif, normal and italic, weight 400.
- Interface and body: Inter Tight, weights 400, 500, and 600.
- Display headings use tight tracking and approximately `0.9`–`1.05` line
  height.
- Body copy uses approximately `1.55` line height.
- Fonts are loaded through `next/font` unless licensing or delivery constraints
  require approved self-hosted files.

## Color foundations

### Light theme

| Role         | Reference value |
| ------------ | --------------- |
| Canvas       | `#f5f3ef`       |
| Surface      | `#ffffff`       |
| Primary text | `#15141b`       |
| Muted text   | `#6a6773`       |
| Divider      | `#dcd8d0`       |

### Dark theme

| Role         | Reference value |
| ------------ | --------------- |
| Canvas       | `#08080d`       |
| Surface      | `#101018`       |
| Primary text | `#f2f0f7`       |
| Muted text   | `#8e8b9a`       |
| Divider      | `#22212c`       |

### Accent field

- Violet: `#7c5cff` / `#a78bfa`
- Pink: `#ff5fa2`
- Amber: `#ffb347`
- Cyan: `#3de0ff`

These values are starting points. Every semantic combination requires contrast
validation.

## Layout

- Content width: approximately `1120px`.
- Global horizontal gutter: `24px`, reduced carefully on narrow screens.
- Sticky translucent header: approximately `64px` high.
- Hero: two columns on desktop and a single intentional flow on mobile.
- Work: sticky project summary paired with a large screenshot composition.
- Play: responsive card grid plus reading and inspiration collections.
- About: portrait/profile column paired with story, experience, and awards.
- Major sections use generous vertical rhythm, approximately `72px`–`96px`.
- Narrow-screen breakpoint begins around `820px`; compact navigation behavior
  begins around `520px`.

Breakpoints become named SCSS tokens rather than repeated literal media queries.

## Content modules

- Identity, location, local time, availability, and short introduction
- Selected work with metadata, screenshots, and complete case studies
- Side experiments and visual illustrations
- Reading notes and inspiration links
- Personal story, experience, awards, and recognition
- Contact actions
- Static, reviewed FAQ content

Mock content must remain visibly identified in the content inventory and cannot
be published as a verified claim.

## Navigation

- Sticky header anchors the experience.
- Section links reflect the active viewport section.
- Keyboard shortcuts are optional enhancements, never the only navigation.
- Theme and contact controls remain independent.
- Mobile navigation can simplify while preserving access to every section.
- Menus support Escape, focus management, outside click, and visible focus.

## Card expansion

- Every card uses a real link to a canonical detail route.
- JavaScript progressively enhances the link into a card-to-page transition.
- The presentation layer begins at the source card rectangle and expands to the
  viewport.
- Project media morphs through an SVG clip path.
- Detail content follows the primary expansion in a deliberate sequence.
- Close and browser Back restore a predictable state and focus.
- Direct route entry renders the complete page without transition state.
- Reduced motion uses an immediate route change or short fade.

The legacy Codrops implementation is inspiration only. Production code must use
modern typed APIs and verified licensing.

## Text reveals

- Apply staggered reveals to the hero, section headings, case-study headings,
  and footer statement only.
- Keep semantic text intact and expose visual split spans as presentation.
- Use overflow clipping and transform/opacity animation.
- Begin reveals when content enters the viewport.
- Ensure fonts are ready before line-dependent measurement.
- Reduced motion presents the final text immediately.
- Do not split long body copy into animated characters.

## Surface treatment

- Thin semantic borders and quiet elevated surfaces
- Rounded cards and media frames, generally `14px`–`24px`
- Soft shadows used sparingly around interactive media
- Gradient aura behind the hero
- Gradient accents reserved for emphasis
- Hover elevation paired with equivalent keyboard focus treatment

## Motion

- Primary expressive easing: approximately
  `cubic-bezier(0.16, 1, 0.3, 1)`.
- Expansion easing: approximately `cubic-bezier(0.7, 0, 0.2, 1)`.
- Entrances use restrained opacity and vertical translation.
- Hover motion remains subtle and transform-only where possible.
- Theme transitions progressively enhance the immediate theme change.
- `prefers-reduced-motion: reduce` disables nonessential motion.
- Scroll parallax, custom cursor, and canvas particles are optional post-launch
  candidates and require profiling.

## Implementation boundaries

- `apps/web` is the only production application.
- Do not copy generated templates, scripts, global selector overrides, inline
  styles, embedded data URLs, or platform runtime calls into production.
- Use Next.js Server Components by default and focused Client Components for
  interaction.
- SCSS owns tokens, themes, mixins, responsiveness, and reusable component
  styling.
- Tailwind is limited to localized utility adjustments.
- Use typed mock content shaped around future Prismic models.
- Do not ship assets until provenance and usage rights are confirmed.
- Test blur, shadows, animation, canvas work, and pointer effects on
  lower-powered mobile devices.
