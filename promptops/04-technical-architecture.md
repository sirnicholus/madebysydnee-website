# 04 — Technical Architecture

## Recommended production stack

- Framework: Next.js 16 App Router
- UI runtime: React 19
- Language: TypeScript with strict mode
- Styling: Tailwind CSS 4 plus CSS variables for brand tokens
- BaaS: Supabase
- Database: Supabase PostgreSQL
- File storage: Supabase Storage for approved portfolio and brand assets
- Data access: `@supabase/ssr` plus generated database types
- Content: Supabase-backed services, work items, site settings, and published gallery data
- Forms: React Hook Form plus Zod validation
- Email delivery: Supabase Edge Function or Next.js server action using Resend
- Images: Next Image with Supabase Storage; add a dedicated image CDN only when transformation needs justify it
- Booking: external provider link or embed selected by owner; do not build scheduling logic
- Analytics: Vercel Web Analytics or PostHog with privacy-aware configuration
- Error monitoring: Sentry when production traffic begins
- Testing: Vitest and Testing Library for logic/components; Playwright for critical journeys
- Source control: Git and GitHub
- CI: GitHub Actions
- Hosting: Vercel
- Package manager: pnpm

## Why this stack

Supabase is the MVP backend system of record. It centralizes portfolio content, services, site settings, inquiry records, and approved media while keeping the Next.js frontend deployable independently. Authentication is not required for public visitors in the MVP; administrative authentication may be added when a private content-management interface is approved. The external booking provider remains responsible for scheduling and payment workflows.

## Project structure

```text
src/
  app/
    (marketing)/
    api/
    globals.css
    layout.tsx
  components/
    layout/
    sections/
    ui/
  content/
  lib/
    analytics/
    email/
    supabase/
    validation/
  styles/
  types/
public/
  images/          # local brand-critical assets only
promptops/
supabase/
  migrations/
  seed.sql
  config.toml
tests/
```

## Architectural rules

- Fetch content in Server Components.
- Use the Supabase server client for server-rendered data and the browser client only when an approved interaction requires it.
- Generate TypeScript types from the database schema and use them in repository adapters.
- Put schema changes in versioned SQL migrations; never make untracked production-only schema edits.
- Enable Row Level Security for every table reachable through the Data API.
- Use the service-role key only in trusted server-only code and never expose it through `NEXT_PUBLIC_*` variables.
- Keep provider SDKs behind small adapters in `src/lib`.
- Centralize environment parsing in a server-only module.
- Use static generation for marketing routes whenever possible.
- Revalidate content only when a CMS is introduced.
- Avoid a global state library unless real shared client state appears.
- Keep external booking integration replaceable through configuration.

## Environment variables

Document placeholders in [`.env.example`](../.env.example), never real values:

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_BOOKING_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=
SENTRY_DSN=
```

Of the Supabase settings, only the URL and anon key may be public. Next.js treats `NEXT_PUBLIC_*` values as public, so use only a client-side project key for PostHog. Keep the Supabase service-role key, Resend credentials, and contact recipient server-only.
