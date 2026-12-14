# Changelog

All notable changes to this starter are documented here.

## [Unreleased]

### Phase 5 - Blocks and documentation
- Added isolated, copy-paste blocks in `src/components/blocks` (metric card,
  time-series chart, funnel chart, retention heatmap, events table, date-range
  select, pricing table, hero) with typed props and demo exports.
- Added documentation: README, structure, connecting a real API, blocks guide,
  metrics/formulas, credits, changelog.

### Phase 4 - App complements
- Segments page: segment cards and searchable/paginated people table.
- Settings page: workspace details, team list, example (fake) API keys, and
  simulated billing/subscription. All simulated, no real secrets or payments.

### Phase 3 - App core
- Pure analytics in `src/lib/analytics` (overview metrics, funnel conversion,
  weekly cohort retention, date-range/format helpers) with unit tests.
- Overview, Events, Funnels, and Retention screens with loading/empty/error
  states, charts/tables, and accessible alternatives.

### Phase 2 - Marketing and access
- Marketing pages (home, features, pricing, FAQ) with placeholder content.
- Simulated auth (demo account), guarded `/app` routes, sign-up and 3-step
  onboarding.

### Phase 1 - Base
- Vite + React + strict TypeScript + Tailwind v4 + shadcn/ui scaffold.
- Theme (light/dark), routing, layouts, typed domain model, seeded fictional
  dataset, typed async demo API layer.
