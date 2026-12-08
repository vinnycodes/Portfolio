# Portfolio

Portfolio v3 is a static-first Next.js and Prismic application managed with pnpm
and Turborepo. The production site, Storybook workspace, and browser tests share
the same React components and design tokens.

## Architecture

- **Application:** Next.js App Router with React Server Components by default.
- **Content:** Prismic, with models and generated types managed from
  `apps/web`.
- **Rendering:** Static generation and cached server rendering by default;
  request-time rendering only when a route requires it.
- **Backend:** Next.js Route Handlers for bounded work such as Prismic
  revalidation webhooks and future Vercel Cron endpoints.
- **Styling:** SCSS for the design system and reusable visual behavior; Tailwind
  CSS for localized utility adjustments.
- **Delivery:** Vercel previews, production deployments, functions, and cache
  revalidation.
- **Quality:** TypeScript, ESLint, Prettier, Storybook, Vitest, Playwright, and
  automated accessibility checks.

## Styling boundary

SCSS is the source for design tokens, themes, functions, mixins, breakpoints,
global rules, and complex component styling. Tailwind is a separate CSS pipeline
used for small, local layout and spacing adjustments. Both systems consume the
same runtime CSS custom properties; Tailwind must not introduce a competing set
of brand tokens.

```text
apps/web/src/styles/
├── abstracts/       # Sass variables, functions, and mixins
├── _actions.scss    # Shared action controls
├── _components.scss # Composed component styling
├── _tokens.scss     # Runtime design tokens and themes
├── global.scss      # Sass entry point
└── tailwind.css     # Tailwind entry point and token bridge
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

The workflow in `.github/workflows/branch-protection.yml` validates merge
direction. Repository rulesets must separately require that check, CI, and the
Vercel deployment check on `master` and `prod`.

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
└── web/    # Next.js application and Prismic models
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
| `pnpm test`            | Test every story in Chromium             |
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
