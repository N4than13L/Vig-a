import type { Cohort, CohortRetentionPoint, Event } from "@/types";
import { addDays, fromIsoDate, startOfUtcDay, toIsoDate } from "@/lib/date";

export type CohortRetentionRow = {
  cohort: Cohort;
  /** Period 0 is always 100% of the cohort (or 0 when the cohort is empty). */
  points: CohortRetentionPoint[];
};

export type RetentionMatrix = {
  /** Number of periods shown after period 0 (period 0 is always included). */
  periodCount: number;
  rows: CohortRetentionRow[];
};

/**
 * Builds a weekly cohort retention matrix.
 *
 * Definition:
 * - Cohort membership: users whose `createdAt` falls inside the cohort's
 *   [startedAt, endedAt] calendar window (UTC). The cohort size is trusted as
 *   the stored value; rates are based on that size.
 * - A cohort member is "retained" in period N when they have at least one event
 *   in the Nth 7-day window after the cohort start (period 0 = cohort week).
 * - Each user counts once per period. Users with no events in a period are not
 *   retained for that period (they may return in a later one).
 */
export function computeRetentionMatrix(
  cohorts: readonly Cohort[],
  users: readonly { id: string; createdAt: string }[],
  events: readonly Pick<Event, "userId" | "timestamp">[],
  options: { periods?: number; now?: Date } = {},
): RetentionMatrix {
  const periodCount = options.periods ?? 8;
  const now = startOfUtcDay(options.now ?? new Date());

  // Map userId -> set of active calendar days (UTC). A day set is enough to
  // answer "was this user active during period N?" with a simple range check.
  const activeDaysByUser = new Map<string, Set<string>>();
  for (const event of events) {
    const day = event.timestamp.slice(0, 10);
    let days = activeDaysByUser.get(event.userId);
    if (!days) {
      days = new Set();
      activeDaysByUser.set(event.userId, days);
    }
    days.add(day);
  }

  const rows: CohortRetentionRow[] = cohorts
    .filter((cohort) => cohort.granularity === "week")
    .map((cohort) => {
      const cohortStart = fromIsoDate(cohort.startedAt);
      const cohortEnd = fromIsoDate(cohort.endedAt);
      const cohortStartMs = cohortStart.getTime();
      const cohortEndMs = cohortEnd.getTime();

      const members = users.filter((user) => {
        const created = startOfUtcDay(new Date(user.createdAt)).getTime();
        return created >= cohortStartMs && created <= cohortEndMs;
      });

      const points: CohortRetentionPoint[] = [];
      for (let period = 0; period <= periodCount; period += 1) {
        const periodStart = addDays(cohortStart, period * 7);
        const periodEnd = addDays(periodStart, 6);

        // Don't report future periods as 0% — mark them as empty/NaN-like by
        // skipping; the UI renders a dash for missing cells. Period 0 is always shown.
        if (period > 0 && periodStart.getTime() > now.getTime()) break;

        let retainedUsers = 0;
        for (const member of members) {
          const days = activeDaysByUser.get(member.id);
          if (!days) continue;
          // Check each calendar day in the period window (7 checks max per user).
          let active = false;
          for (let offset = 0; offset < 7; offset += 1) {
            const day = toIsoDate(addDays(periodStart, offset));
            if (day > toIsoDate(periodEnd)) break;
            if (days.has(day)) {
              active = true;
              break;
            }
          }
          if (active) retainedUsers += 1;
        }

        const size = cohort.size || members.length;
        points.push({
          period,
          retainedUsers,
          rate: size === 0 ? 0 : retainedUsers / size,
        });
      }

      return { cohort, points };
    });

  return { periodCount, rows };
}
