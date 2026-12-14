# Product analytics demo starter

Starter for a product-analytics SaaS demo (marketing site + auth + app) built
with Vite, React, strict TypeScript, Tailwind CSS v4, and shadcn/ui.

**All data is fictional**, generated from a fixed seed, and served through a
typed async demo API layer. There is no real backend, no real auth, no real
payments, and no real user-data collection.

> Placeholder name/branding/copy. Replace `[IMAGEN: ...]` markers and sample
> content with your own licensed assets before publishing.

## Requirements

- Node.js 22.22+ (or current LTS)
- npm 11+

## Install and run

```bash
npm install
npm run dev      # dev server with HMR
npm run build    # type-check + production build
npm run preview  # serve the production build
```

## Quality checks

```bash
npm run lint       # oxlint
npm run typecheck  # tsc -b (no emit)
npm test           # vitest (analytics unit tests)
```

## Demo access (simulated)

- Demo account: `demo@example.com` / `demo1234` (shown on the sign-in screen).
- Sign-up accepts any valid email and a password of 8+ characters, then runs a
  3-step simulated onboarding. The session is stored in `localStorage` under
  `demo-auth-session`.
- `/app` routes are guarded; signing out returns to `/login`.

## What's included

- **Marketing:** home, features, pricing (plans loaded from demo data), FAQ.
- **Auth:** login, signup, onboarding (simulated).
- **App:** Overview (metrics + daily chart), Events (search/filter/sort/paginate),
  Funnels (step conversion + window), Retention (weekly cohort matrix),
  Segments/People, Settings (workspace, team, example API keys, simulated billing).
- **States:** loading / empty / error on data views; light/dark theme.

## Documentation

- [`docs/structure.md`](docs/structure.md) — project structure and conventions
- [`docs/connecting-an-api.md`](docs/connecting-an-api.md) — swap the demo layer for a real backend
- [`docs/blocks.md`](docs/blocks.md) — copy-paste blocks
- [`docs/metrics.md`](docs/metrics.md) — metric definitions and formulas
- [`CREDITS.md`](CREDITS.md) — dependencies and licenses
- [`CHANGELOG.md`](CHANGELOG.md)

## Notes

- The demo dataset is anchored to the current date (`src/data/demo-dataset.ts`);
  values are deterministic for a given day/seed but not fixed across calendar days.
- Analytics calculations are pure and tested (`src/lib/analytics`).
- No compliance (GDPR/SOC 2/etc.) is claimed by this starter.
