# 03 — Information Architecture

## Routes

- `/` — Home
- `/about` — Sydnee's story, approach, approved portraiture
- `/services` — owner-approved services and booking guidance
- `/work` — portfolio/gallery index
- `/work/[slug]` — optional scalable look/project detail
- `/book` — booking explanation and secure handoff to the selected provider
- `/contact` — focused inquiry form and approved contact channels
- `/policies` — cancellations, lateness, deposits, preparation, and other approved policies
- `/privacy` — privacy notice

## Home page order

1. Minimal header
2. Editorial hero with main portrait and retained inset portrait
3. Short brand position statement
4. Featured services
5. Selected work/gallery
6. About preview
7. Booking CTA
8. Footer

## Navigation

Primary navigation should use concise labels: `HOME`, `ABOUT`, `SERVICES`, `WORK`, `BOOK`. Contact and policies can live in the footer unless owner research shows they need higher prominence.

## Content model

Use typed content structures generated from or mapped to the Supabase schema:

```ts
type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description?: string;
  priceLabel?: string;
  durationLabel?: string;
  image?: ImageAsset;
  featured: boolean;
  bookingUrl?: string;
};

type WorkItem = {
  slug: string;
  title: string;
  category?: string;
  coverImage: ImageAsset;
  images: ImageAsset[];
  description?: string;
  featured: boolean;
  publishedAt?: string;
};

type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint?: { x: number; y: number };
};
```

## Content rules

- Never publish empty sections just because they exist in the wireframe.
- Never invent social proof.
- Every image needs purposeful alt text; decorative images use empty alt text.
- Each page needs one clear primary action.
- Booking should always be reachable in at most one navigation action.
- Public pages may read only published Supabase records.
- Draft or inactive records must never appear in public queries.
