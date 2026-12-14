import { addDays, startOfUtcDay, toIsoDate } from "@/lib/date";
import type { DateRange, DateRangePreset, TimeZone } from "@/types";

const PRESET_DAYS: Record<Exclude<DateRangePreset, "custom">, number> = {
  last_7_days: 7,
  last_30_days: 30,
  last_90_days: 90,
};

/**
 * Resolves a preset into an inclusive calendar-day range ending today (UTC).
 * The demo anchors "today" on the current date; pass `now` in tests for stability.
 */
export function resolveDateRangePreset(
  preset: Exclude<DateRangePreset, "custom">,
  timeZone: TimeZone,
  now = new Date(),
): DateRange {
  const end = startOfUtcDay(now);
  const days = PRESET_DAYS[preset];
  return {
    preset,
    from: toIsoDate(addDays(end, -(days - 1))),
    to: toIsoDate(end),
    timeZone,
  };
}
