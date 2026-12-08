# 09 — Deployment and Handoff

## Environments

- Local development
- Vercel preview per pull request
- Vercel production from the protected main branch
- Separate hosted Supabase development/staging and production projects

## CI gates

Every pull request must run install, lint, type-check, unit tests, and production build. Add Playwright against preview or a stable test environment for critical paths.

Database changes must also validate Supabase migrations, seed behavior, and RLS policy tests before merge. Production migrations require review and a rollback or forward-fix plan.

## Launch checklist

- Owner approved all copy, prices, policies, and images.
- Image usage rights confirmed.
- Booking URL tested on mobile and desktop.
- Inquiry delivery tested with a real approved destination.
- Spam controls tested.
- Production Supabase migrations applied and recorded.
- Row Level Security verified for every exposed table.
- Storage policies and allowed asset types verified.
- Anonymous users cannot read inquiries, drafts, or private media.
- Inquiry retention and deletion policy approved.
- Domain and HTTPS active.
- Canonical URL, sitemap, robots, metadata, favicon, and social preview verified.
- Analytics consent behavior matches owner decision and applicable requirements.
- Accessibility and responsive checks complete.
- No placeholder content or secrets in repository/build output.
- Rollback path documented.

## Owner handoff

Provide:

- README with setup, scripts, environment variables, architecture, and deployment instructions
- Content update guide
- Image preparation guide
- Booking-provider update instructions
- Contact delivery troubleshooting
- Supabase migration, backup, restore, Storage, and RLS instructions
- Domain/DNS record summary
- Known limitations and prioritized next steps

## Scale path

1. Launch with Supabase PostgreSQL, Storage, inquiry persistence, and external booking.
2. Add a protected Supabase Auth-powered admin interface when Sydnee needs no-code content management.
3. Add automated image transformations or a dedicated CDN when media volume justifies it.
4. Add richer portfolio filtering only after enough work exists to justify it.
5. Add client accounts, commerce, or custom scheduling only as separate approved product phases with new privacy and security reviews.
