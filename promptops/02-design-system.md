# 02 — Design System

## Creative direction

Translate the saved reference into a responsive editorial system. Preserve its tension between oversized typography, negative space, a dominant portrait, and a smaller inset image. The result should feel premium, modern, deliberate, and visually confident.

## Foundation tokens

Create CSS variables and map Tailwind utilities to them:

- `--color-ink`: near-black for type and high contrast
- `--color-cream`: pale warm cream page background
- `--color-lime`: electric-lime signature accent
- `--color-paper`: light neutral surface
- `--color-muted`: subdued supporting text
- `--color-line`: restrained borders
- `--font-display`: high-impact editorial display face
- `--font-body`: clean, highly legible sans serif
- `--space-section`: fluid section spacing using `clamp()`
- `--radius-sm`, `--radius-md`: restrained radii; avoid bubbly UI
- `--shadow-image`: subtle editorial image depth

Use the actual sampled colors from approved brand assets when available. Until then, keep all provisional values in one token file so they are easy to replace.

## Typography

- Display text: uppercase, tight tracking, compact line height, responsive with `clamp()`.
- Body text: readable line length of roughly 45–75 characters.
- Navigation: minimal and crisp; do not let decorative type reduce usability.
- Maintain the exact headline `FIX YOUR CROWN` without punctuation.
- Do not rasterize text into images.

## Hero composition

- Desktop: asymmetrical editorial grid; oversized headline, dominant portrait, inset portrait layered with intentional overlap, primary CTA visible without competing clutter.
- Tablet: preserve image hierarchy and readable headline wrapping.
- Mobile: stack deliberately; keep the main portrait first-class, reposition the inset image without hiding it, and prevent headline collisions.
- The inset image is required, not decorative filler to remove at smaller sizes.

## Components

- `SiteHeader`: wordmark, nav, booking CTA, accessible mobile menu
- `EditorialHero`: exact headline, supporting copy, main portrait, inset portrait, CTA
- `SectionIntro`: editorial label, title, optional copy
- `ServiceCard`: title, approved summary, approved metadata, CTA
- `GalleryGrid`: responsive image composition, not a uniform commodity grid
- `GalleryItem`: optimized image, meaningful alt text, optional category
- `EditorialQuote`: owner-approved copy only
- `BookingCTA`: consistent high-priority conversion block
- `InquiryForm`: labeled, validated, status-aware
- `SiteFooter`: navigation, social links, legal links

## Motion

- Use subtle opacity/transform reveals and restrained hover feedback.
- Respect `prefers-reduced-motion`.
- Motion must not block content, delay CTA access, or cause layout shift.
- Avoid scroll-jacking, cursor replacement, autoplay audio, and excessive parallax.

## Responsive checkpoints

Design fluidly, then explicitly inspect approximately 375, 768, 1024, and 1440 pixels. No text-image collision, horizontal scrolling, orphaned CTA, or illegible navigation is acceptable.
