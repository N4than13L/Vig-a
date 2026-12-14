import { addDays, fromIsoDate, toIsoDate } from "@/lib/date";
import type {
  DateRange,
  IsoDate,
  PeriodGranularity,
  TimeSeriesPoint,
} from "@/types";

/** Inclusive number of calendar days in a range (min 1 when from === to). */
export function countDays(range: Pick<DateRange, "from" | "to">): number {
  const ms =
    fromIsoDate(range.to).getTime() - fromIsoDate(range.from).getTime();
  return Math.floor(ms / 86_400_000) + 1;
}

/** Previous range of the same length, ending the day before `from`. */
export function previousRange(range: Pick<DateRange, "from" | "to">): {
  from: IsoDate;
  to: IsoDate;
} {
  const days = countDays(range);
  return {
    from: toIsoDate(addDays(fromIsoDate(range.from), -days)),
    to: toIsoDate(addDays(fromIsoDate(range.from), -1)),
  };
}

/** True when the ISO timestamp falls on a calendar day inside the inclusive range. */
export function isInRange(
  timestamp: string,
  range: Pick<DateRange, "from" | "to">,
): boolean {
  const day = timestamp.slice(0, 10);
  return day >= range.from && day <= range.to;
}

/**
 * Buckets a timestamp into a period key (the period start date).
 * - day: the calendar day (UTC).
 * - week: Monday of that ISO week (UTC).
 * - month: first day of that month (UTC).
 * Dates are treated as UTC calendar days, matching the demo's UTC timestamps.
 */
export function bucketStart(
  timestamp: string,
  granularity: PeriodGranularity,
): IsoDate {
  const day = timestamp.slice(0, 10);
  if (granularity === "day") return day;

  const date = fromIsoDate(day);
  if (granularity === "month") {
    return toIsoDate(
      new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1)),
    );
  }

  // ISO week: Monday is the start. getUTCDay() returns 0 for Sunday.
  const weekday = date.getUTCDay();
  const diffToMonday = weekday === 0 ? -6 : 1 - weekday;
  return toIsoDate(addDays(date, diffToMonday));
}

/** Lists every day in an inclusive range, in order. */
export function listDays(range: Pick<DateRange, "from" | "to">): IsoDate[] {
  const days: IsoDate[] = [];
  let cursor = fromIsoDate(range.from);
  const end = fromIsoDate(range.to);
  while (cursor.getTime() <= end.getTime()) {
    days.push(toIsoDate(cursor));
    cursor = addDays(cursor, 1);
  }
  return days;
}

/**
 * Builds a zero-filled daily series over a range.
 * `valueForDay` returns the metric value for a day key (YYYY-MM-DD).
 */
export function buildDailySeries(
  range: Pick<DateRange, "from" | "to">,
  valueForDay: (day: IsoDate) => number,
): TimeSeriesPoint[] {
  return listDays(range).map((date) => ({ date, value: valueForDay(date) }));
}
