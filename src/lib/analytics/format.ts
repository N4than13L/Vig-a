/** Formats a ratio (0.1234) as a percentage string like "12.3%". */
export function formatPercent(rate: number, fractionDigits = 1): string {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(rate);
}

/**
 * Formats a signed percentage change (0.12 => "+12.0%", -0.05 => "-5.0%").
 * Returns an em dash when the change is undefined (no previous baseline).
 */
export function formatChange(rate: number | null, fractionDigits = 1): string {
  if (rate === null) return "—";
  const sign = rate > 0 ? "+" : "";
  return `${sign}${formatPercent(rate, fractionDigits)}`;
}

/** Formats whole seconds as "Xm Ys" / "Xs" for short durations. */
export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  if (safe < 60) return `${safe}s`;
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;
  return remaining === 0 ? `${minutes}m` : `${minutes}m ${remaining}s`;
}

/** Formats a number with grouping, e.g. 12345 -> "12,345". */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
