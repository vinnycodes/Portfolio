# 001 - Application Architecture

**Date:** 2026-12-07
**Status:** Accepted (supersedes the Astro decision dated 2026-09-28)

## Context

Portfolio v3 needs fast public pages and structured editorial content, but it
also needs a straightforward path to authenticated features, webhooks,
scheduled jobs, and other backend capabilities. The team is already productive
with React and Next.js and values an integrated platform for routing, layouts,
caching, metadata, and server endpoints.

## Decision

Use Next.js with the App Router in the existing pnpm and Turborepo monorepo.
React Server Components are the default component boundary. Add Client
Components only when browser state, effects, or event handlers require them.

Generate public content statically and use Next.js cache revalidation after CMS
publishing. Use Route Handlers for bounded backend work such as CMS webhooks,
authentication callbacks, and endpoints invoked by Vercel Cron.

## Consequences

### Positive

- Routing, layouts, metadata, caching, revalidation, and backend endpoints use
  one maintained application model.
- Static pages remain fast while dynamic features have a direct upgrade path.
- Prismic preview and visual-editing integrations have first-party Next.js
  support.

### Negative

- The framework surface is larger than a static-first Astro site.
- Developers must avoid unnecessary client JavaScript.
- Existing Astro components and stories require migration.
