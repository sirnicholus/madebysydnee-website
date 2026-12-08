# 05 — Data and Integrations

## MVP data strategy

Supabase is the source of truth from the MVP onward. Use PostgreSQL for structured content and operational records, Supabase Storage for approved media, versioned migrations for schema changes, and generated TypeScript types for application safety. Local mock data is allowed only during isolated UI development and must not remain the production data source.

## Initial Supabase schema

- `services`: `id`, `slug`, `name`, `short_description`, `description`, `price_label`, `duration_label`, `booking_url`, `featured`, `status`, `sort_order`, timestamps
- `work_items`: `id`, `slug`, `title`, `description`, `category`, `cover_image_path`, `featured`, `status`, `published_at`, timestamps
- `work_images`: `id`, `work_item_id`, `storage_path`, `alt_text`, `width`, `height`, `focal_x`, `focal_y`, `sort_order`
- `site_settings`: keyed configuration for approved public contact, social, booking, and SEO values
- `inquiries`: `id`, contact fields, inquiry type, message, status, consent timestamp, created timestamp

Use UUID primary keys, appropriate foreign keys, checks, indexes, and cascading behavior. Never store secrets in `site_settings`.

## Access policies

- Anonymous visitors may read only records with `status = 'published'` from public content tables.
- Anonymous visitors may insert a narrowly validated inquiry through a server-controlled path; they may never select or update inquiries.
- Storage buckets are private by default. Use a public bucket only for deliberately public portfolio assets, or issue signed URLs from trusted server code.
- Service-role access is limited to trusted server code, migrations, and administrative operations.
- Authentication is optional for the public MVP and required before any future admin dashboard is exposed.

## Booking integration

- Store the booking destination in `NEXT_PUBLIC_BOOKING_URL`.
- Use one reusable booking-link component.
- Open in the same tab by default; clearly label a new tab if intentionally used.
- Preserve UTM parameters only when the booking provider supports them safely.
- Track booking CTA clicks without sending sensitive user information.
- If an embed is later chosen, provide a direct-link fallback.

## Inquiry form

Suggested fields: name, email, inquiry type, message, and optional preferred timeframe. Do not collect health information or unnecessary sensitive data.

- Validate with shared Zod schema on client and server.
- Add honeypot and basic rate limiting.
- Return accessible success and error states.
- Insert the normalized inquiry into Supabase through trusted server code.
- Trigger notification email through a Supabase Edge Function or server-side Resend adapter.
- Never expose the service-role or Resend key.
- Do not log full inquiry bodies in production.
- Include a concise consent/privacy notice.

## Content-management upgrade trigger

Add a protected Supabase-backed admin interface when at least one is true:

- Updates occur multiple times per month.
- A non-developer must manage content.
- Gallery filtering and project pages become operationally important.
- Draft preview, audit history, or scheduled publishing is required.

## Image pipeline

- Store approved portfolio media in Supabase Storage; reserve `/public` for brand-critical assets that belong in the codebase.
- Preserve original files outside the deploy bundle.
- Record alt text and dimensions with the content entry.
- Validate MIME type, size, ownership, and storage path before upload.
- Use a dedicated image CDN only when advanced transformations or delivery volume justify it.
- Do not hotlink social-media images.

## Migration and seed rules

- Every schema or policy change must be represented in `supabase/migrations`.
- Maintain safe development seed data in `supabase/seed.sql`; never copy real inquiries into seed files.
- Test migrations locally before applying them to hosted environments.
- Keep separate Supabase projects for development/staging and production when the site reaches production operations.

## Analytics events

- `booking_cta_clicked` with page and CTA placement
- `service_viewed` with service slug
- `gallery_item_opened` with item slug
- `inquiry_submitted` with inquiry type only

Never attach names, email addresses, message contents, or other personal data to analytics events.
