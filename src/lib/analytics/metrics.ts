import type { Event, Metric, Session, TimeSeriesPoint } from "@/types";
import {
  buildDailySeries,
  countDays,
  isInRange,
  previousRange,
} from "./periods";
import type { DateRange } from "@/types";

export type OverviewMetrics = {
  metrics: Metric[];
  activeUsersSeries: TimeSeriesPoint[];
  eventsSeries: TimeSeriesPoint[];
};

/**
 * Percentage change as a ratio (0.12 = +12%).
 * Returns null when the previous value is 0, because a relative change would be
 * misleading ("from 0 to 10" is not an infinite % increase in this UI).
 */
export function percentageChange(
  current: number,
  previous: number,
): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return (current - previous) / previous;
}

/** Counts distinct user ids. Used for active-user metrics. */
export function countUniqueUsers(userIds: Iterable<string>): number {
  return new Set(userIds).size;
}

/**
 * Average session duration in whole seconds.
 * Returns 0 when there are no sessions, so the UI can render a stable value.
 */
export function averageSessionDuration(
  sessions: readonly Pick<Session, "durationSeconds">[],
): number {
  if (sessions.length === 0) return 0;
  const total = sessions.reduce(
    (sum, session) => sum + session.durationSeconds,
    0,
  );
  return Math.round(total / sessions.length);
}

/**
 * Computes overview metrics for a date range and the equivalent previous range.
 * - Active users: distinct users with at least one event in the range.
 * - Sessions: number of sessions that started in the range.
 * - Avg. session duration: mean of session.durationSeconds in the range.
 * - Events: total events in the range.
 * Series are per calendar day (UTC) so charts line up with the range selector.
 */
export function computeOverviewMetrics(
  events: readonly Event[],
  sessions: readonly Session[],
  range: DateRange,
): OverviewMetrics {
  const currentEvents = events.filter((event) =>
    isInRange(event.timestamp, range),
  );
  const currentSessions = sessions.filter((session) =>
    isInRange(session.startedAt, range),
  );

  const prev = previousRange(range);
  const previousEvents = events.filter((event) =>
    isInRange(event.timestamp, prev),
  );
  const previousSessions = sessions.filter((session) =>
    isInRange(session.startedAt, prev),
  );

  const activeUsers = countUniqueUsers(
    currentEvents.map((event) => event.userId),
  );
  const prevActiveUsers = countUniqueUsers(
    previousEvents.map((event) => event.userId),
  );

  const avgDuration = averageSessionDuration(currentSessions);
  const prevAvgDuration = averageSessionDuration(previousSessions);

  const metrics: Metric[] = [
    {
      key: "active_users",
      label: "Active users",
      value: activeUsers,
      previousValue: prevActiveUsers,
      changeRate: percentageChange(activeUsers, prevActiveUsers),
      format: "number",
    },
    {
      key: "sessions",
      label: "Sessions",
      value: currentSessions.length,
      previousValue: previousSessions.length,
      changeRate: percentageChange(
        currentSessions.length,
        previousSessions.length,
      ),
      format: "number",
    },
    {
      key: "average_session_duration",
      label: "Avg. session duration",
      value: avgDuration,
      previousValue: prevAvgDuration,
      changeRate: percentageChange(avgDuration, prevAvgDuration),
      format: "duration",
    },
  ];

  // Series: one point per day. Active users counts distinct users per day;
  // event volume counts events per day.
  const usersByDay = new Map<string, Set<string>>();
  const eventsByDay = new Map<string, number>();
  for (const event of currentEvents) {
    const day = event.timestamp.slice(0, 10);
    eventsByDay.set(day, (eventsByDay.get(day) ?? 0) + 1);
    const users = usersByDay.get(day) ?? new Set<string>();
    users.add(event.userId);
    usersByDay.set(day, users);
  }

  const activeUsersSeries = buildDailySeries(
    range,
    (day) => usersByDay.get(day)?.size ?? 0,
  );
  const eventsSeries = buildDailySeries(
    range,
    (day) => eventsByDay.get(day) ?? 0,
  );

  // Guard against an impossible range (empty series would break charts).
  if (countDays(range) < 1) {
    return { metrics, activeUsersSeries: [], eventsSeries: [] };
  }

  return { metrics, activeUsersSeries, eventsSeries };
}
