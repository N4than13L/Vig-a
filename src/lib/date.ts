import type { IsoDate, IsoDateTime, TimeZone } from "@/types";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

/** Start of the UTC day that contains the given date. */
export function startOfUtcDay(date: Date): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_IN_MS);
}

export function toIsoDate(date: Date): IsoDate {
  return date.toISOString().slice(0, 10);
}

export function toIsoDateTime(date: Date): IsoDateTime {
  return date.toISOString();
}

export function fromIsoDate(date: IsoDate): Date {
  return new Date(`${date}T00:00:00.000Z`);
}

/**
 * Formats a calendar date. Calendar dates carry no time, so they are formatted
 * in UTC to avoid shifting one day when the visitor is west of UTC.
 */
export function formatDate(date: IsoDate, locale = "en-GB"): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(fromIsoDate(date));
}

/** Formats a timestamp in the workspace time zone, not the visitor's. */
export function formatDateTime(
  timestamp: IsoDateTime,
  timeZone: TimeZone,
  locale = "en-GB",
): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(timestamp));
}
