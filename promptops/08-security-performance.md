# 08 — Security and Performance

## Security

- Validate and normalize inquiry input on the server.
- Enable Row Level Security on every Supabase table exposed through the Data API and test each policy.
- Use the anon key only for operations explicitly permitted by RLS.
- Keep the Supabase service-role key in trusted server-only code; never import it into Client Components.
- Validate Storage uploads by MIME type, file size, path, and authorization.
- Use signed URLs for private assets and short expiration times appropriate to the use case.
- Escape or safely render all user-controlled values.
- Add rate limiting and honeypot protection to form endpoints.
- Keep provider secrets server-side.
- Use least-privilege provider keys.
- Add appropriate security headers: CSP, frame policy, referrer policy, permissions policy, and content-type protection.
- Restrict remote image domains explicitly.
- Keep dependencies current and review production dependency changes.
- Do not store form submissions unless the owner explicitly chooses a retention system and policy.
- Supabase is the planned inquiry store. Before production launch, document the owner-approved retention period and deletion procedure.

## Performance budgets

- Target Lighthouse scores of 90+ for Performance, Accessibility, Best Practices, and SEO on representative mobile tests.
- Target LCP under 2.5 seconds, CLS under 0.1, and INP under 200 milliseconds at the 75th percentile.
- Keep initial client JavaScript minimal; the visual design does not justify making the whole page a Client Component.
- Prioritize only the true above-the-fold hero image.
- Size images correctly and use responsive `sizes`.
- Self-host/subset fonts when licensing permits and avoid excessive font weights.
- Lazy-load below-fold images and noncritical integrations.
- No autoplay video in the MVP hero.

## Observability

- Add privacy-safe error reporting when production traffic begins.
- Monitor Web Vitals and booking-link failures.
- Monitor Supabase database, Edge Function, Storage, and rate-limit failures without logging inquiry content.
- Never send contact-form content to analytics or error breadcrumbs.
