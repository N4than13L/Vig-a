import { describe, expect, it } from "vitest";
import { createDemoDataset } from "@/data/demo-dataset";
import { addDays, startOfUtcDay, toIsoDate } from "@/lib/date";

const FIXED_NOW = new Date("2026-06-30T12:00:00.000Z");
const dataset = createDemoDataset({ now: FIXED_NOW });

describe("createDemoDataset", () => {
  it("is reproducible for the same anchor date", () => {
    const first = createDemoDataset({ now: FIXED_NOW });
    const second = createDemoDataset({ now: FIXED_NOW });

    expect(JSON.stringify(first)).toBe(JSON.stringify(second));
  });

  it("only uses the reserved example.com email domain", () => {
    for (const user of dataset.users) {
      expect(user.email.endsWith("@example.com")).toBe(true);
    }
  });

  it("attaches every event to a known user and session", () => {
    const userIds = new Set(dataset.users.map((user) => user.id));
    const sessionIds = new Set(dataset.sessions.map((session) => session.id));

    for (const event of dataset.events) {
      expect(userIds.has(event.userId)).toBe(true);
      expect(sessionIds.has(event.sessionId)).toBe(true);
    }
  });

  it("keeps each session eventCount in sync with its events", () => {
    const counts = new Map<string, number>();
    for (const event of dataset.events) {
      counts.set(event.sessionId, (counts.get(event.sessionId) ?? 0) + 1);
    }

    for (const session of dataset.sessions) {
      expect(counts.get(session.id) ?? 0).toBe(session.eventCount);
    }
  });

  it("keeps events inside their session time range", () => {
    const sessions = new Map(
      dataset.sessions.map((session) => [session.id, session]),
    );

    for (const event of dataset.events) {
      const session = sessions.get(event.sessionId);
      expect(session).toBeDefined();
      if (!session) continue;

      expect(event.timestamp >= session.startedAt).toBe(true);
      expect(event.timestamp <= session.endedAt).toBe(true);
    }
  });

  it("keeps timestamps inside the 90-day window", () => {
    const end = startOfUtcDay(FIXED_NOW);
    const start = addDays(end, -89);
    const startDate = toIsoDate(start);
    const endDate = toIsoDate(end);

    expect(dataset.events.length).toBeGreaterThan(0);

    for (const event of dataset.events) {
      const date = event.timestamp.slice(0, 10);
      expect(date >= startDate).toBe(true);
      expect(date <= endDate).toBe(true);
    }
  });

  it("never places activity before the user signed up", () => {
    const createdByUser = new Map(
      dataset.users.map((user) => [user.id, user.createdAt.slice(0, 10)]),
    );

    for (const session of dataset.sessions) {
      const createdAt = createdByUser.get(session.userId);
      expect(createdAt).toBeDefined();
      if (!createdAt) continue;
      expect(session.startedAt.slice(0, 10) >= createdAt).toBe(true);
    }
  });

  it("builds eight weekly cohorts with users in them", () => {
    expect(dataset.cohorts).toHaveLength(8);
    const total = dataset.cohorts.reduce((sum, cohort) => sum + cohort.size, 0);
    expect(total).toBeGreaterThan(0);
  });

  it("derives segment user counts from the users list", () => {
    const ownersAndAdmins = dataset.users.filter(
      (user) => user.role === "owner" || user.role === "admin",
    ).length;
    const segment = dataset.segments.find(
      (candidate) => candidate.id === "seg_owners",
    );

    expect(segment?.userCount).toBe(ownersAndAdmins);
  });
});
