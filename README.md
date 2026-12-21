# Portfolio

Portfolio v3 is a static-first Next.js and Prismic application managed with pnpm
and Turborepo. The production site, Storybook workspace, and browser tests share
the same React components and design tokens.

## Architecture

- **Application:** Next.js App Router with React Server Components by default.
- **Content:** Typed placeholder content for now
  (`apps/web/src/data/mock/`). Prismic replaces it, behind the same types.
- **Rendering:** Static generation and cached server rendering by default;
  request-time rendering only when a route requires it.
- **Backend:** Next.js Route Handlers for bounded work such as Prismic
  revalidation webhooks and future Vercel Cron endpoints.
- **Styling:** Tailwind CSS for simple styles, SCSS modules for complex ones.
- **Delivery:** Vercel previews, production deployments, functions, and cache
  revalidation.
- **Quality:** TypeScript, ESLint, Prettier, Storybook, Vitest, Playwright, and
  automated accessibility checks.

## Status

The new design lives at `/rebuild`, hidden from search engines, until its
content is real. The old homepage stays at `/` until then. Remaining work is in
the [execution plan](docs/plans/portfolio-v3-execution-plan.md).

## Styling

Tailwind handles simple, single-purpose styles in the markup. SCSS modules
handle what it can't say cleanly, or any class list over 100 characters. Text
styles come from the `prtfo-*` roles. The full rules are in
[ADR 008](docs/decisions/008-translating-the-design.md).

```text
apps/web/src/styles/
├── tailwind.css    # Design tokens (@theme) and cascade layers
├── typography.css  # prtfo-* text roles
├── global.scss     # Base rules; imports the partials below
├── _themes.scss    # Dark theme and responsive token values
├── _reveal.scss    # Text and block reveal animations
├── _actions.scss   # Old homepage's buttons and links
├── _legacy.scss    # Old homepage's styles, removed at launch
├── scss/           # Breakpoints, functions, and mixins (@use 'scss' as *)
├── fonts.ts        # Web fonts
└── *.test.ts       # Fail when the styling rules are broken
```

## Branch and production flow

The `prod` branch is the only branch connected to the live production site.
Production changes follow this promotion path:

```text
v3 / approved integration branch
            ↓
         master
            ↓
          prod
            ↓
    live Vercel deployment
```

- Pull requests and non-production branches receive Vercel previews.
- Only approved integration branches may merge into `master`.
- Only `master` may merge into `prod`.
- A production merge must pass the required GitHub CI and Vercel checks.
- A failed Vercel deployment does not replace the last healthy production
  deployment.

Nothing in the repository enforces the merge direction. Repository rulesets
must require CI and the Vercel deployment check on `master` and `prod`.

## Design reference

The tracked source of truth is
[`docs/design/v3-reference.md`](docs/design/v3-reference.md). The visual
direction is inspired in part by [nevflynn.com](https://nevflynn.com), but the
portfolio uses its own components, content, tokens, and interaction behavior.
Private design exports remain ignored and are not production dependencies.

## Requirements

- Node.js 26
- pnpm 12.6.0

## Workspace

```text
apps/
└── web/    # Next.js application
```

## Commands

Run commands from the repository root:

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `pnpm install`         | Install workspace dependencies           |
| `pnpm dev`             | Start persistent development tasks       |
| `pnpm build`           | Build all applications                   |
| `pnpm check`           | Run workspace type and framework checks  |
| `pnpm lint`            | Lint React, TypeScript, and stories      |
| `pnpm test`            | Run unit tests, then stories in Chromium |
| `pnpm test:e2e`        | Test critical production journeys        |
| `pnpm storybook`       | Start the design-system workspace        |
| `pnpm storybook:build` | Build the static design-system site      |
| `pnpm preview`         | Preview the production web build         |
| `pnpm format`          | Format source and documentation          |
| `pnpm format:check`    | Check formatting without modifying files |

Copy `.env.example` to `.env.local` and configure the Prismic repository and
secrets before connecting content. Prismic publishes call `/api/revalidate`
with the configured webhook secret.

Architecture decisions live in `docs/decisions/`. Install the Storybook browser
once with `pnpm --filter @portfolio/web exec playwright install chromium`; CI
installs Chromium automatically.
