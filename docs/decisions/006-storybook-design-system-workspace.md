# 006 - Storybook Design-System Workspace

**Date:** 2026-12-07
**Status:** Accepted

## Context

Portfolio v3 needs a granular place to inspect design foundations, semantic actions, responsive composition, and accessibility behavior before content expansion. Static documentation alone can drift from production CSS and cannot exercise focus or browser behavior.

## Decision

Use Storybook 10 with its official Next.js Vite framework as the executable design-system workspace.

- Import the production global stylesheet and render production React components directly.
- Use an original portfolio-branded documentation experience inspired by the
  information architecture of mature systems such as Vibe, without forking
  their repositories or adopting their production components and tokens.
- Maintain Welcome, Rebuild, and Foundations documentation that records the
  intent, architecture, content strategy, implementation status, and standards
  behind the portfolio.
- Review typed content states, responsive behavior, accessibility requirements,
  and reduced motion before composing components into production pages.
- Organize the catalog into foundations, actions, navigation, surfaces, layout, and patterns.
- Document tokens through previews that consume the actual CSS custom properties.
- Namespace component-owned selectors under each component's root class so
  production and documentation styles remain composable.
- Keep buttons, action links, text links, and icon buttons semantically separate.
- Run every component story through Vitest and Playwright Chromium in light and dark themes.
- Configure the accessibility addon so Axe violations fail the browser suite.
- Keep generic product components out of scope until portfolio behavior requires them.

Coordinate Next.js and Storybook upgrades to preserve static Storybook builds,
React composition, and Vitest browser stories.

## Consequences

### Positive

- Documentation, tests, and the production site share components and tokens.
- Responsive and accessibility regressions are caught before deployment.
- The catalog can grow with portfolio needs without becoming a speculative UI library.
- The rebuild's reasoning remains visible alongside its implementation.

### Negative

- Storybook introduces development-only React dependencies and a larger toolchain, although none ship in the Next.js production bundle.
- Testing both themes increases CI installation and execution time.
- Custom documentation blocks require maintenance as Storybook evolves.
- Next.js and Storybook upgrades require explicit compatibility validation.
