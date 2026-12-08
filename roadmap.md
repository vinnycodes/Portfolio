# Portfolio v3 Roadmap

This roadmap tracks the Next.js, Prismic, and Vercel rebuild from foundation through launch. Detailed implementation steps and completion criteria live in `docs/plans/portfolio-v3-execution-plan.md`.

## Phase 0: Governance

- Maintain the active architecture decisions in `docs/decisions/`.
- Keep the roadmap and execution plan aligned with those decisions.
- Record non-trivial decisions and implementation lessons in `docs/agent-log.md`.

## Phase 1: Monorepo Foundation

**Status:** Complete (2026-09-30)

- Create the pnpm and Turborepo workspace.
- Create a fresh Next.js application in `apps/web` and discard the legacy implementation.
- Pin Node and pnpm versions and establish root commands.
- Keep raw design-reference artifacts private and ignored.
- Verify the minimal application before adding integrations.

## Phase 2: Quality Baseline

**Status:** Complete (2026-09-30)

- Add workspace formatting, typechecking, and build commands.
- Add linting and tests with the first code that benefits from them.
- Add GitHub Actions for pull requests and branch pushes.
- Ensure all quality checks run from a clean, frozen install.
- Treat Storybook accessibility violations and failed interaction tests as CI failures.

## Phase 3: Design Foundation

**Status:** Complete (2026-09-30)

- Use `docs/design/v3-reference.md` as the visual source of truth.
- Self-host approved Figtree files and define the design tokens.
- Establish CSS layers and build the responsive shell, navigation, ambient background, and base card primitive.
- Implement accessible focus and reduced-motion behavior with the initial components.
- Maintain granular Storybook documentation for foundations, actions, navigation, surfaces, layouts, and composed patterns.

## Phase 4: Prismic Foundation

- Create a new Prismic repository and production dataset.
- Configure the Prismic CLI and Type Builder for `apps/web`.
- Define profile, social-link, project, note, page, image, and SEO schemas.
- Generate TypeScript types from schemas and Prismic API queries.
- Deploy Studio through Prismic and configure allowed origins.

## Phase 5: Profile Vertical Slice

- Add the typed Prismic client and profile query to `apps/web`.
- Build the profile and social-card experience from published Prismic content.
- Handle optional and unavailable content intentionally.
- Trigger a Vercel rebuild when relevant content is published.
- Validate the complete content-to-page workflow before expanding the schema usage.

## Phase 6: Portfolio Experience

- Add story, current-focus, inspiration, project, note, and contact cards incrementally.
- Add category filtering and theme selection with semantic, persistent controls.
- Use modern CSS and add styling dependencies only when a concrete limitation requires them.
- Implement responsive, keyboard-accessible, and reduced-motion behavior.
- Add client-side dependencies only for interactions that justify them.

## Phase 7: Content Experiences

- Build project indexes and case-study routes.
- Build note indexes and article routes.
- Add managed pages where a dedicated schema is unnecessary.
- Complete metadata, canonical URLs, sitemap, robots directives, and social previews.

## Phase 8: Vercel Delivery

**Status:** In progress

- Connect `apps/web` to Vercel.
- Keep `prod` as production, promote only from `master`, and use pull requests
  for previews.
- Configure development, preview, and production environment variables.
- Connect Prismic publish events to a Vercel deploy hook.
- Attach the production domain only after launch checks pass.

## Phase 9: Launch

- Seed and review production content.
- Complete accessibility, responsive, SEO, and performance audits.
- Verify Prismic publishing, preview deployments, and production rebuilds.
- Merge the approved integration branch into `master`, then promote `master`
  into `prod` after CI and Vercel checks pass.

## Future Application Work

- Authentication and protected experiences.
- Tags, filtering, and full-text search.
- Managed PostgreSQL and pgvector for semantic retrieval.
- RAG and content-assistance workflows.
- Dedicated workers for ingestion and other long-running jobs.
- Analytics and application observability.

Provider choices for future services remain deferred until concrete requirements exist.
