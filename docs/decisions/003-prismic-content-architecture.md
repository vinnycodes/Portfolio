# 003 - Prismic Content Architecture

**Date:** 2026-12-07
**Status:** Accepted (supersedes the Sanity decision dated 2026-09-28)

## Context

The portfolio needs structured, editable content and a CMS that integrates
cleanly with the Next.js application architecture.

## Decision

Use Prismic as the hosted content platform. Use the hosted Type Builder for
content models and the Prismic CLI to synchronize models, generate types, and
create component files.
Generate TypeScript types from the models and fetch content in React Server
Components.

Generate public routes statically by default. Use Prismic previews for editorial
review and a protected webhook Route Handler to trigger cache revalidation.
Prismic owns editorial content and media, not future user data.

## Consequences

### Positive

- The Type Builder and CLI provide composable pages and generated types without
  a separate local modeling application.
- First-party Next.js tooling supports previews and visual editing.
- Publishing can update cached pages without a full deployment.

### Negative

- Prismic introduces platform-specific models, slices, and APIs.
- Preview and webhook behavior require environment configuration.
