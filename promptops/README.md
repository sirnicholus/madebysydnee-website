# MADEBYSYDNEE Cursor PromptOps

Start here, before `00-operating-contract.md`. Use the files below in numeric order. Before each phase, tell Cursor: “Read `promptops/00-operating-contract.md` and the relevant phase file before starting.”

## Order

1. [00-operating-contract.md](00-operating-contract.md)
2. [01-product-brief.md](01-product-brief.md)
3. [02-design-system.md](02-design-system.md)
4. [03-information-architecture.md](03-information-architecture.md)
5. [04-technical-architecture.md](04-technical-architecture.md)
6. [05-data-and-integrations.md](05-data-and-integrations.md)
7. [06-build-sequence.md](06-build-sequence.md)
8. [07-quality-accessibility-seo.md](07-quality-accessibility-seo.md)
9. [08-security-performance.md](08-security-performance.md)
10. [09-deployment-handoff.md](09-deployment-handoff.md)
11. [10-cursor-task-template.md](10-cursor-task-template.md)

Cursor must treat `00-operating-contract.md` as permanent and the remaining files as phase-specific requirements. If requirements conflict, the lower-numbered file wins unless the owner explicitly changes the decision.

## Locked MVP stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase PostgreSQL, Supabase Storage, Supabase server/browser clients, Zod, React Hook Form, Resend, GitHub, and Vercel. Supabase is the required BaaS from Phase 0 onward; all schema changes use migrations and all exposed tables require Row Level Security.
