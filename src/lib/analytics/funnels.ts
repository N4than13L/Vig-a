import type { DateRange, Event, Funnel } from "@/types";

export type FunnelStepResult = {
  stepId: string;
  label: string;
  eventName: string;
  users: number;
  /** Share of the first step's users who reached this step (0..1). */
  conversionFromFirst: number;
  /** Share of the previous step's users who reached this step (0..1). null for step 1. */
  conversionFromPrevious: number | null;
  /** Users who reached the previous step but not this one. 0 for step 1. */
  dropOff: number;
};

export type FunnelResult = {
  funnelId: string;
  /** Users who entered the first step in the selected range. */
  totalEntered: number;
  /** Users who completed every step within the conversion window. */
  totalCompleted: number;
  /** totalCompleted / totalEntered (0..1), or 0 when nobody entered. */
  overallConversionRate: number;
  steps: FunnelStepResult[];
};

/**
 * Computes funnel conversion for a date range.
 *
 * Definition (per user, "first touch in range"):
 * - A user enters the funnel at their FIRST occurrence of step 1 inside `range`.
 * - Step k (k > 1) converts if the user has any event of step k at or after the
 *   time they reached step k-1 and within `conversionWindowDays` of step 1.
 * - Each user is counted once per step. Events outside the range only count as
 *   later-step completions (they cannot start a funnel entry).
 * This makes the result deterministic and easy to explain to buyers.
 */
export function computeFunnelResult(
  funnel: Funnel,
  events: readonly Event[],
  range: DateRange,
): FunnelResult {
  const windowMs = funnel.conversionWindowDays * 86_400_000;

  // Index event timestamps by (eventName -> userId -> sorted timestamps[]).
  const byName = new Map<string, Map<string, number[]>>();
  for (const event of events) {
    let byUser = byName.get(event.name);
    if (!byUser) {
      byUser = new Map();
      byName.set(event.name, byUser);
    }
    const list = byUser.get(event.userId) ?? [];
    list.push(Date.parse(event.timestamp));
    byUser.set(event.userId, list);
  }
  for (const byUser of byName.values()) {
    for (const list of byUser.values()) list.sort((a, b) => a - b);
  }

  const firstStep = funnel.steps[0];

  // For each entering user, record the entry time (first step-1 event in range).
  const entryTimes = new Map<string, number>();
  if (firstStep) {
    const candidates = byName.get(firstStep.eventName);
    if (candidates) {
      for (const [userId, times] of candidates) {
        const inRange = times.find((time) => {
          const day = new Date(time).toISOString().slice(0, 10);
          return day >= range.from && day <= range.to;
        });
        if (inRange !== undefined) entryTimes.set(userId, inRange);
      }
    }
  }

  const totalEntered = entryTimes.size;
  const steps: FunnelStepResult[] = [];
  // Users who reached the previous step, with the time they reached it.
  let previousReached: Map<string, number> = new Map(entryTimes);

  funnel.steps.forEach((step, index) => {
    let reached: Map<string, number>;
    if (index === 0) {
      reached = new Map(entryTimes);
    } else {
      reached = new Map();
      const candidates = byName.get(step.eventName);
      for (const [userId, previousTime] of previousReached) {
        const times = candidates?.get(userId);
        if (!times) continue;
        // First occurrence at/after previous step and within the window from entry.
        const entryTime = entryTimes.get(userId) ?? previousTime;
        const deadline = entryTime + windowMs;
        const completion = times.find(
          (time) => time >= previousTime && time <= deadline,
        );
        if (completion !== undefined) reached.set(userId, completion);
      }
    }

    const users = reached.size;
    const previousUsers = index === 0 ? users : previousReached.size;
    steps.push({
      stepId: step.id,
      label: step.label,
      eventName: step.eventName,
      users,
      conversionFromFirst: totalEntered === 0 ? 0 : users / totalEntered,
      conversionFromPrevious:
        index === 0 ? null : previousUsers === 0 ? 0 : users / previousUsers,
      dropOff: index === 0 ? 0 : Math.max(0, previousUsers - users),
    });

    previousReached = reached;
  });

  const totalCompleted =
    steps.length > 0 ? (steps[steps.length - 1]?.users ?? 0) : 0;

  return {
    funnelId: funnel.id,
    totalEntered,
    totalCompleted,
    overallConversionRate:
      totalEntered === 0 ? 0 : totalCompleted / totalEntered,
    steps,
  };
}
