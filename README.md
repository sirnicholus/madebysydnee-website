# MADEBYSYDNEE — The Crown Series

Start with the [Cursor PromptOps guide](promptops/README.md) for the phase order, operating contract, and locked MVP stack.

The site uses Next.js 16 App Router, React, Tailwind CSS, and self-hosted Anton and Manrope. Home, About, Services, Work, Book, Contact, Policies, and Privacy are separate pages with their own URLs. The content is local; no cloud credentials are needed to preview the site.

## Run

Use Node 22.12 or newer.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run test:pages
npm start
```

Open `http://127.0.0.1:5173` in development. Edits appear as you save. `npm start` serves the production build and inquiry API on port 3000 (`PORT` overrides this). `npm run test:pages` tests the production build on a temporary local port, including the inquiry endpoint with isolated test storage.

On Vercel, use the **Next.js** preset and default build/output settings (remove any old Vite or `dist` overrides). Deploy the branch containing these changes. Set `NEXT_PUBLIC_SITE_URL` to the final site origin for canonical links; see the inquiry storage limitation below before accepting real submissions.

## Design and content

- `src/tokens.css`: the single token source. Ink, cream, and lime include pixel locations sampled from `madebysydnee-template.png`. Paper, muted text, rules, the lighter cream canvas, type, spacing, radii, and image depth can be adjusted here. Tailwind exposes utilities such as `text-ink`, `bg-lime`, `font-display`, `py-section`, `rounded-sm`, and `shadow-image`.
- `src/app/page.tsx` is Home; each other page has its own file, e.g. `src/app/about/page.tsx` for `/about` and `src/app/policies/page.tsx` for `/policies`. `src/app/layout.tsx` provides the shared header and footer.
- **Edit About:** change `studio.about` in `src/content.js`. **Edit Services:** fill in `studio.services` with approved entries (`title`, optional `summary`, `metadata` string array, `cta`).
- **Add gallery photos:** put approved files in `public/images/` and add entries to `plates` in `src/content.js`. Each entry has `src` (e.g. `/images/style.webp`), `width`, `height`, `alt`, `title`, and `category`. `heroPhotos` controls the two homepage portraits separately.
- **Booking:** `/book` links to the inquiry page until you set `NEXT_PUBLIC_BOOKING_URL` to an approved HTTPS provider and rebuild. No appointment is reserved by the inquiry form.
- `src/Editorial.jsx` contains the shared editorial components. `src/SiteHeader.tsx` handles navigation and `src/InquiryForm.jsx` renders the form on `/contact`.
- **Homepage photos:** `npm run assets -- "path/to/Sydnee.png" "path/to/loc-detail.png"` exports the warm color portrait and black-and-white inset to `public/images/`. The finished WebPs are included; no originals are needed to run the site. If you use different source dimensions, update `heroPhotos` to match the outputs. Without arguments, the script regenerates only the old stock references.

## Inquiries

The form submits to `POST /api/inquiries` in development, preview, and production. The server validates the fields and stores one private JSON record per submission in `~/.madebysydnee/inquiries`. Set `INQUIRY_DIR` to a persistent, writable directory **outside the served files** when hosting. A success state means the request was saved; it does not reserve an appointment or send email.

Vercel functions do not provide persistent local storage. Before using the form for real clients on Vercel, connect the handler to durable storage such as the planned Supabase backend. The form retains entered details on failure and does not show success without a receipt from the server.
