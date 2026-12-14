/**
 * Block index: isolated, copy-paste-ready demo blocks.
 * Each block receives data via props and does not depend on other blocks or global state.
 * See /docs/blocks.md for copy instructions.
 */
export {
  DateRangeSelectBlock,
  DateRangeSelectBlockDemo,
} from "./date-range-select-block";
export type {
  DateRangeSelectBlockProps,
  DateRangePresetValue,
} from "./date-range-select-block";

export { MetricCardBlock, MetricCardBlockDemo } from "./metric-card-block";
export type { MetricCardBlockProps } from "./metric-card-block";

export {
  TimeSeriesChartBlock,
  TimeSeriesChartBlockDemo,
} from "./time-series-chart-block";
export type { TimeSeriesChartBlockProps } from "./time-series-chart-block";

export { FunnelChartBlock, FunnelChartBlockDemo } from "./funnel-chart-block";
export type {
  FunnelChartBlockProps,
  FunnelChartStep,
} from "./funnel-chart-block";

export {
  RetentionHeatmapBlock,
  RetentionHeatmapBlockDemo,
} from "./retention-heatmap-block";
export type {
  RetentionHeatmapBlockProps,
  RetentionCell,
  RetentionRow,
} from "./retention-heatmap-block";

export { EventsTableBlock, EventsTableBlockDemo } from "./events-table-block";
export type { EventsTableBlockProps } from "./events-table-block";

export {
  PricingTableBlock,
  PricingTableBlockDemo,
} from "./pricing-table-block";
export type {
  PricingTableBlockProps,
  BillingInterval,
} from "./pricing-table-block";

export { HeroBlock, HeroBlockDemo } from "./hero-block";
export type { HeroBlockProps } from "./hero-block";
