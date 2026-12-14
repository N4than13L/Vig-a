# Copying a block

Reusable blocks live in `src/components/blocks`. Each block is:

- isolated (no imports from other blocks, no global app state);
- typed (props define its data);
- accessible and responsive;
- shipped with a small `*Demo` export that renders fictional sample data.

## Available blocks

| Block | File | Purpose |
| --- | --- | --- |
| `DateRangeSelectBlock` | `date-range-select-block.tsx` | 7/30/90-day range selector |
| `MetricCardBlock` | `metric-card-block.tsx` | Single headline metric + change |
| `TimeSeriesChartBlock` | `time-series-chart-block.tsx` | Area chart + table alternative |
| `FunnelChartBlock` | `funnel-chart-block.tsx` | Funnel bars + conversion table |
| `RetentionHeatmapBlock` | `retention-heatmap-block.tsx` | Cohort retention table/heatmap |
| `EventsTableBlock` | `events-table-block.tsx` | Event list table |
| `PricingTableBlock` | `pricing-table-block.tsx` | Pricing cards with interval toggle |
| `HeroBlock` | `hero-block.tsx` | Marketing hero section |

## How to copy one

1. Copy the block file from `src/components/blocks/`.
2. Read the **dependency comment at the top of the file** and copy the listed
   dependencies (usually a few `src/components/ui/*` files, a `src/lib/*` helper,
   and/or a `src/types/*` type).
3. Make sure your project has the same base setup (React, Tailwind theme tokens,
   and for the chart block: `recharts` + the shadcn chart wrapper).
4. Import the block and pass data via props. Use the exported `*Demo` component
   as a reference for the expected shape.

## Notes

- Blocks use the theme tokens (`bg-card`, `text-muted-foreground`, `chart-*`, etc.).
  They look right when the same CSS variables are present.
- The chart and funnel bars are visual; each provides a text/table alternative so
  the data is not conveyed by color alone.
- Blocks do not fetch data. Load data in your page/hook and pass it in.
