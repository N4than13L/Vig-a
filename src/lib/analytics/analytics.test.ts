import { describe, expect, it } from "vitest";
import { computeFunnelResult } from "./funnels";
import { computeOverviewMetrics, percentageChange } from "./metrics";
import { buildDailySeries, bucketStart, previousRange } from "./periods";
import { computeRetentionMatrix } from "./retention";
import type { DateRange, Event, Funnel } from "@/types";

const range: DateRange = {
  preset: "last_7_days",
  from: "2026-06-01",
  to: "2026-06-07",
  timeZone: "Europe/Madrid",
};

function event(
  partial: Partial<Event> & Pick<Event, "id" | "userId" | "name" | "timestamp">,
): Event {
  return {
    id: partial.id,
    workspaceId: "ws_demo",
    userId: partial.userId,
    sessionId: partial.sessionId ?? "ses_1",
    name: partial.name,
    timestamp: partial.timestamp,
    properties: partial.properties ?? {},
    context: partial.context ?? {
      device: "desktop",
      countryCode: "ES",
      browser: "Chrome",
      path: "/app",
      source: "direct",
    },
  };
}

describe("periods", () => {
  it("computes the previous range with the same length", () => {
    expect(previousRange(range)).toEqual({
      from: "2026-05-25",
      to: "2026-05-31",
    });
  });

  it("buckets timestamps by day, ISO week and month (UTC)", () => {
    expect(bucketStart("2026-06-03T12:00:00.000Z", "day")).toBe("2026-06-03");
    expect(bucketStart("2026-06-03T12:00:00.000Z", "week")).toBe("2026-06-01"); // Monday
    expect(bucketStart("2026-06-07T12:00:00.000Z", "week")).toBe("2026-06-01");
    expect(bucketStart("2026-06-15T12:00:00.000Z", "month")).toBe("2026-06-01");
  });

  it("builds a zero-filled daily series", () => {
    const series = buildDailySeries(
      { from: "2026-06-01", to: "2026-06-03" },
      (day) => (day === "2026-06-02" ? 4 : 0),
    );
    expect(series).toEqual([
      { date: "2026-06-01", value: 0 },
      { date: "2026-06-02", value: 4 },
      { date: "2026-06-03", value: 0 },
    ]);
  });
});

describe("overview metrics", () => {
  it("counts active users, sessions and computes change vs previous range", () => {
    const events: Event[] = [
      event({
        id: "e1",
        userId: "u1",
        name: "page_view",
        timestamp: "2026-06-01T10:00:00.000Z",
      }),
      event({
        id: "e2",
        userId: "u1",
        name: "page_view",
        timestamp: "2026-06-01T10:05:00.000Z",
      }),
      event({
        id: "e3",
        userId: "u2",
        name: "page_view",
        timestamp: "2026-06-02T10:00:00.000Z",
      }),
      // previous range
      event({
        id: "p1",
        userId: "u1",
        name: "page_view",
        timestamp: "2026-05-26T10:00:00.000Z",
      }),
    ];
    const sessions = [
      {
        id: "s1",
        workspaceId: "ws",
        userId: "u1",
        startedAt: "2026-06-01T10:00:00.000Z",
        endedAt: "2026-06-01T10:10:00.000Z",
        durationSeconds: 600,
        entryPath: "/",
        exitPath: "/",
        device: "desktop" as const,
        countryCode: "ES",
        eventCount: 2,
      },
      {
        id: "s0",
        workspaceId: "ws",
        userId: "u1",
        startedAt: "2026-05-26T10:00:00.000Z",
        endedAt: "2026-05-26T10:05:00.000Z",
        durationSeconds: 300,
        entryPath: "/",
        exitPath: "/",
        device: "desktop" as const,
        countryCode: "ES",
        eventCount: 1,
      },
    ];

    const result = computeOverviewMetrics(events, sessions, range);

    const activeUsers = result.metrics.find(
      (metric) => metric.key === "active_users",
    );
    expect(activeUsers?.value).toBe(2);
    expect(activeUsers?.previousValue).toBe(1);
    expect(activeUsers?.changeRate).toBe(1); // +100%

    const sessionMetric = result.metrics.find(
      (metric) => metric.key === "sessions",
    );
    expect(sessionMetric?.value).toBe(1);

    const duration = result.metrics.find(
      (metric) => metric.key === "average_session_duration",
    );
    expect(duration?.value).toBe(600);
    expect(duration?.changeRate).toBe(1);

    expect(result.activeUsersSeries).toHaveLength(7);
    expect(result.activeUsersSeries[0]).toEqual({
      date: "2026-06-01",
      value: 1,
    });
    expect(result.activeUsersSeries[1]).toEqual({
      date: "2026-06-02",
      value: 1,
    });
    expect(result.eventsSeries[0]).toEqual({ date: "2026-06-01", value: 2 });
  });

  it("returns null change when there is no previous baseline", () => {
    expect(percentageChange(10, 0)).toBeNull();
    expect(percentageChange(0, 0)).toBe(0);
  });
});

describe("funnel conversion", () => {
  it("counts ordered step completions within the conversion window", () => {
    const funnel: Funnel = {
      id: "f1",
      workspaceId: "ws_demo",
      name: "Signup",
      description: "",
      conversionWindowDays: 7,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
      steps: [
        { id: "s1", label: "Sign up", eventName: "sign_up" },
        { id: "s2", label: "Project", eventName: "project_created" },
      ],
    };

    const events: Event[] = [
      event({
        id: "e1",
        userId: "u1",
        name: "sign_up",
        timestamp: "2026-06-02T10:00:00.000Z",
      }),
      event({
        id: "e2",
        userId: "u1",
        name: "project_created",
        timestamp: "2026-06-03T10:00:00.000Z",
      }),
      event({
        id: "e3",
        userId: "u2",
        name: "sign_up",
        timestamp: "2026-06-02T11:00:00.000Z",
      }),
      // outside window
      event({
        id: "e4",
        userId: "u3",
        name: "sign_up",
        timestamp: "2026-06-02T12:00:00.000Z",
      }),
      event({
        id: "e5",
        userId: "u3",
        name: "project_created",
        timestamp: "2026-06-20T12:00:00.000Z",
      }),
      // enters before range: should NOT count as entry
      event({
        id: "e6",
        userId: "u4",
        name: "sign_up",
        timestamp: "2026-05-20T12:00:00.000Z",
      }),
      event({
        id: "e7",
        userId: "u4",
        name: "project_created",
        timestamp: "2026-06-03T12:00:00.000Z",
      }),
    ];

    const result = computeFunnelResult(funnel, events, range);

    expect(result.totalEntered).toBe(3); // u1,u2,u3
    expect(result.totalCompleted).toBe(1); // only u1
    expect(result.overallConversionRate).toBeCloseTo(1 / 3);
    expect(result.steps[0]).toMatchObject({
      users: 3,
      conversionFromFirst: 1,
      dropOff: 0,
    });
    expect(result.steps[1]).toMatchObject({
      users: 1,
      conversionFromFirst: 1 / 3,
      dropOff: 2,
    });
  });
});

describe("retention", () => {
  it("computes weekly cohort retention rates", () => {
    const cohorts = [
      {
        id: "c1",
        workspaceId: "ws_demo",
        name: "Week of 2026-06-01",
        granularity: "week" as const,
        startedAt: "2026-06-01",
        endedAt: "2026-06-07",
        size: 2,
        createdAt: "2026-06-07T00:00:00.000Z",
      },
    ];
    const users = [
      { id: "u1", createdAt: "2026-06-01T10:00:00.000Z" },
      { id: "u2", createdAt: "2026-06-03T10:00:00.000Z" },
    ];
    const events: Pick<Event, "userId" | "timestamp">[] = [
      { userId: "u1", timestamp: "2026-06-02T10:00:00.000Z" }, // period 0
      { userId: "u1", timestamp: "2026-06-10T10:00:00.000Z" }, // period 1
      { userId: "u2", timestamp: "2026-06-04T10:00:00.000Z" }, // period 0 only
    ];

    const matrix = computeRetentionMatrix(cohorts, users, events, {
      periods: 2,
      now: new Date("2026-06-20T00:00:00.000Z"),
    });

    expect(matrix.rows).toHaveLength(1);
    expect(matrix.rows[0]?.points[0]).toMatchObject({
      period: 0,
      retainedUsers: 2,
      rate: 1,
    });
    expect(matrix.rows[0]?.points[1]).toMatchObject({
      period: 1,
      retainedUsers: 1,
      rate: 0.5,
    });
    expect(matrix.rows[0]?.points[2]).toMatchObject({
      period: 2,
      retainedUsers: 0,
      rate: 0,
    });
  });
});
