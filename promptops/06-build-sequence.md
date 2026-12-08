# 06 — Build Sequence

Implement one phase at a time. Commit after each passing phase.

## Phase 0 — Bootstrap

- Create Next.js/TypeScript/Tailwind project with pnpm.
- Configure strict TypeScript, ESLint, formatting, path aliases, `.env.example`, and scripts.
- Initialize Supabase locally, connect the project configuration, and add the first versioned migration.
- Configure server and browser Supabase clients with generated database types.
- Create initial tables, indexes, storage buckets, and Row Level Security policies defined in `05-data-and-integrations.md`.
- Add safe seed data and verify anonymous access cannot read drafts or inquiry records.
- Add PromptOps to the repository.
- Establish `main` and feature-branch workflow.
- Verify clean production build.

## Phase 1 — Design foundation

- Add color, type, spacing, border, and motion tokens.
- Configure local or approved web fonts.
- Build container, button/link, section intro, image wrapper, header, and footer.
- Create a temporary design-system preview route during development.
- Verify responsive behavior and focus states.

## Phase 2 — Home vertical slice

- Build the full header-to-booking Home journey.
- Implement the reference-led hero first: `MADEBYSYDNEE`, `FIX YOUR CROWN`, main portrait, retained inset portrait, and `BOOK YOUR RITUAL`.
- Add typed placeholder content only where owner content is pending.
- Read featured services, published work, and public site settings from Supabase through server-side repository functions.
- Confirm desktop and mobile compositions before expanding routes.

## Phase 3 — Core pages

- About
- Services
- Work/Gallery
- Book
- Policies and Privacy
- Reuse components without forcing every section into the same layout.

## Phase 4 — Contact and integrations

- Add validated inquiry form, server handler, spam protection, and Resend adapter.
- Persist normalized inquiry submissions to Supabase through trusted server code.
- Connect email notification through a Supabase Edge Function or server-side Resend adapter.
- Add booking URL integration.
- Add analytics events with privacy-safe payloads.
- Test success, validation failure, provider failure, and keyboard flow.
- Test RLS policies, storage access, and failed database/email paths.

## Phase 5 — Content and polish

- Replace placeholders with approved copy/assets.
- Tune crops and focal points.
- Add restrained motion and reduced-motion behavior.
- Add metadata, sitemap, robots, Open Graph image, and structured data.

## Phase 6 — Prelaunch

- Run full quality gates.
- Test real booking destination and contact delivery.
- Confirm production environment variables and domain.
- Apply reviewed migrations to the production Supabase project and verify RLS before launch.
- Deploy preview for owner approval.
- Record known follow-up items; launch only after owner approves content and integrations.

## Required commands

Ensure equivalent scripts exist:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
supabase db reset
supabase test db
```
