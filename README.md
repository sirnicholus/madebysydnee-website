# MADEBYSYDNEE — The Crown Series

Start with the [Cursor PromptOps guide](promptops/README.md) for the phase order, operating contract, and locked MVP stack.

The current site uses React, Vite, Tailwind CSS, and self-hosted Anton and Manrope. It has not yet been migrated to the required Next.js and Supabase stack. The headline, navigation, captions, and calls to action are live text.

## Run

Use Node 22.12 or newer.

```sh
npm ci
npm run dev
npm test
npm run build
npm start
```

Development defaults to `http://127.0.0.1:5173`. In POSIX workspace paths containing a colon, the dev script watches and rebuilds the production bundle; refresh after edits. Other paths use Vite hot reload. `npm start` serves the built site and its inquiry API on port 3000 (`PORT` overrides this).

## Design and content

- `src/tokens.css`: the single token source. Ink, cream, and lime include pixel locations sampled from `madebysydnee-template.png`. Paper, muted text, rules, the lighter cream canvas, type, spacing, radii, and image depth can be adjusted here. Tailwind exposes utilities such as `text-ink`, `bg-lime`, `font-display`, `py-section`, `rounded-sm`, and `shadow-image`.
- `src/Editorial.jsx`: navigation, editorial composition, reusable gallery and service components, and booking entry points. `src/InquiryForm.jsx` contains the accessible booking dialog.
- `src/content.js`: replace the portrait plates, or supply approved services (`title`, optional `summary`, `metadata` string array, `cta`), a quote (`approved: true`, `text`, optional `attribution`), and social/legal links (`label`, `href`). No testimonial, price, service duration, or social account is assumed.
- `npm run assets`: regenerate the two WebP plates from the supplied circular portrait. The inset is a separate monochrome detail crop of the same photograph. Replace with a second approved photograph here when available.

## Inquiries

The form submits to `POST /api/inquiries` in development, preview, and production. The server validates the fields and stores one private JSON record per submission in `~/.madebysydnee/inquiries`. Set `INQUIRY_DIR` to a persistent, writable directory **outside the served files** when hosting. A success state means the request was saved; it does not reserve an appointment or send email.

For static-only hosting, provide the same endpoint separately or run the included Node server. The form retains entered details on failure and does not show success without a receipt from the server.
