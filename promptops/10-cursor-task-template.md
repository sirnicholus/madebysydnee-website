# 10 — Cursor Task Template

Copy this prompt for each Cursor build step and replace the bracketed values.

```text
Read these files before changing code:
1. promptops/00-operating-contract.md
2. promptops/[PHASE FILE].md

Task: [ONE CLEAR OUTCOME]

Acceptance criteria:
- [VISIBLE OR TESTABLE RESULT]
- [RESPONSIVE REQUIREMENT]
- [ACCESSIBILITY REQUIREMENT]
- [DATA/CONTENT REQUIREMENT]

Constraints:
- Preserve MADEBYSYDNEE, FIX YOUR CROWN with no period, BOOK YOUR RITUAL, the portrait-led editorial layout, and the retained inset portrait.
- Do not invent owner content or expand scope.
- Use Supabase as the MVP BaaS and preserve versioned migrations, generated types, Storage rules, and Row Level Security.
- Inspect the current repository before editing.

Before implementation, respond with:
1. Your understanding of the task.
2. Files you expect to change.
3. Any true blocker. If none, begin.

After implementation, run the relevant quality commands and report:
1. What changed.
2. Verification results.
3. Assumptions or placeholders.
4. The next smallest recommended task.
```

## First Cursor prompt

```text
Read every file in promptops in numeric order. Treat 00-operating-contract.md as permanent project instructions. Then inspect the repository and implement only Phase 0 from 06-build-sequence.md. Initialize the Supabase workflow, create the first migration and RLS policies, configure typed server/browser clients, and add safe seed data. Do not build page UI yet. Finish by running lint, type-check, database policy tests, tests if configured, and the production build. Report changed files, results, and owner inputs still missing.
```

## Home hero prompt

```text
Read promptops/00-operating-contract.md, 01-product-brief.md, 02-design-system.md, 03-information-architecture.md, 04-technical-architecture.md, 05-data-and-integrations.md, and 06-build-sequence.md. Implement Phase 2's Home hero as a complete responsive slice. It must show MADEBYSYDNEE, the exact headline FIX YOUR CROWN with no period, the BOOK YOUR RITUAL CTA, the approved main portrait, and the retained inset portrait. Load published featured content through typed server-side Supabase repository functions. Preserve the pale-cream/electric-lime editorial direction. Use placeholders only for missing approved assets and label them clearly. Verify approximately 375, 768, 1024, and 1440 pixel layouts plus keyboard focus, reduced motion, loading/empty/error states, and draft exclusion.
```
