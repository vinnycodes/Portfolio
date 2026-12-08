# 004 - Hosting And Delivery

**Date:** 2026-12-07
**Status:** Accepted

## Context

The initial portfolio is static-first but will eventually include bounded dynamic features such as authentication callbacks, chat requests, and server-side data access. Hosting should provide previews, safe rollbacks, and a path to functions without requiring server administration.

## Decision

Deploy `apps/web` to Vercel through its Git integration.

Keep the Vercel project rooted at the repository root. The tracked `vercel.json` runs the frozen workspace install and root Turbo build, then publishes the static Next.js output from `apps/web/.next`.

- `prod` is the production branch and the only source for the live site.
- Approved integration branches merge into `master`.
- Only `master` may merge into `prod`.
- Pull requests and non-production branches receive preview deployments.
- GitHub rulesets require CI, merge-direction, and Vercel checks before
  protected branches can advance.
- The production domain is attached only to successful `prod` deployments.
- Failed builds do not replace the last healthy production deployment.
- Prismic hosts content modeling and delivery separately from Vercel.

Keep the Next.js site static until a route needs server execution. Add `Next.js dynamic rendering` at that point and use Vercel Functions for bounded request-response work.

GitHub Actions validates formatting, framework and type checks, tests when present, and builds. Vercel owns deployment; CI does not duplicate deployment through SSH or custom server scripts.

Use a protected Prismic webhook to revalidate published content without a full deployment. Scope environment variables separately for development, preview, and production, and keep credentials server-only.

Do not provision a DigitalOcean Droplet for the initial release. DigitalOcean remains an option for future persistent workers or services that do not fit serverless execution.

## Consequences

### Positive

- Every branch and pull request can be reviewed through an isolated deployment.
- TLS, deployment promotion, rollback behavior, and infrastructure maintenance are managed.
- The application can add server-side routes incrementally.

### Negative

- Runtime features must fit Vercel's execution model or move to another service.
- The system spans Vercel and Prismic rather than one infrastructure provider.
- Usage growth or commercial use may require a paid Vercel plan.
