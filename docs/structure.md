# Project structure

```
/src
  /components/ui         shadcn/ui base components (CLI-managed)
  /components/layout     page shells (marketing, auth, app)
  /components/blocks     isolated copy-paste blocks (Phase 5)
  /features/marketing    marketing pages (home, features, pricing, FAQ)
  /features/auth         sign in, sign up, onboarding, auth guards
  /features/app          overview, events, funnels, retention, segments, settings
  /data                  fictional seeded demo dataset
  /hooks                 shared hooks (async data loading)
  /types                 TypeScript domain types
  /lib/analytics         pure analytics calculations (tested)
  /lib/api               typed async demo API layer (swap point for a real backend)
/docs                    documentation
README.md  CREDITS.md  CHANGELOG.md
```

## Key conventions

- **Types:** strict TypeScript, no `any`. Domain types live in `src/types` and are re-exported from `src/types/index.ts`.
- **Data:** `src/data` generates a fixed-seed, fully fictional dataset. No real people, companies, or data.
- **API layer:** pages load data through `src/lib/api` (async, typed). Components never import `src/data` directly.
- **Analytics:** calculations are pure functions in `src/lib/analytics` with unit tests in `src/lib/analytics/analytics.test.ts`.
- **UI:** Tailwind CSS v4 utilities + shadcn/ui (`src/components/ui`). Theme tokens are defined in `src/index.css`.
- **Routing:** React Router with lazy-loaded app/feature routes (`src/app/router.tsx`).
