# Metrics

All metrics are computed by pure functions in `src/lib/analytics/` from the
demo events/sessions (or, in a real app, from your backend data). Dates are
treated as UTC calendar days; stored timestamps are ISO 8601 UTC.

## Overview metrics (`src/lib/analytics/metrics.ts`)

For a selected inclusive date range:

- **Active users** — number of distinct users with at least one event in the
  range. (`countUniqueUsers` over event `userId`s in range.)
- **Sessions** — number of sessions whose `startedAt` falls in the range.
- **Avg. session duration** — mean of `session.durationSeconds` for sessions in
  the range, rounded to whole seconds. Returns `0` when there are no sessions.

**Comparison:** each metric is also computed for the previous period of the same
length (the contiguous range ending the day before the selected `from`).  
**Change rate** = `(current - previous) / previous` as a ratio (e.g. `0.12` =
+12%). When `previous` is 0, change is `null` (shown as "—") unless both are 0.

**Series:** daily (UTC) series for active users (distinct users per day) and
event count per day, zero-filled over the range.

## Funnels (`src/lib/analytics/funnels.ts`)

Per user, "first touch in range":

- A user **enters** the funnel at their first event matching step 1 inside the
  selected range.
- Step *k* (*k > 1*) **converts** if the user has an event matching step *k* at
  or after the time they reached step *k-1* and within
  `conversionWindowDays` of the step-1 entry.
- Each user counts once per step. Events outside the range cannot start an
  entry (they can only satisfy later steps).
- **Overall conversion** = users completing the last step / users entering step 1.
- **Step conversion** = users reaching the step / users entering step 1; also
  reported vs. previous step. **Drop-off** = previous-step users minus current.

## Retention (`src/lib/analytics/retention.ts`)

Weekly cohorts:

- **Cohort membership:** users whose `createdAt` falls inside the cohort's
  `[startedAt, endedAt]` UTC calendar window.
- **Period N** is the Nth 7-day window after the cohort start (period 0 = the
  cohort week).
- A member is **retained** in period N if they have at least one event in that
  window. Each user counts once per period; users can return in later periods.
- **Rate** = retained users / cohort size (0–1). Future periods are omitted
  (rendered as "—") rather than shown as 0%.

## Formatting helpers (`src/lib/analytics/format.ts`)

`formatNumber`, `formatPercent`, `formatChange`, `formatDuration` (seconds →
`Xm Ys` / `Xs`) for consistent display.
