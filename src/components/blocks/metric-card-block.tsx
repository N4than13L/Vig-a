/**
 * MetricCardBlock
 * Dependencies: @/components/ui/card, @/lib/analytics (formatChange/formatDuration/formatNumber), @/types (Metric)
 * Copy-paste: copy this file and the listed dependencies. Pass a Metric object via props.
 */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatChange, formatDuration, formatNumber } from '@/lib/analytics'
import type { Metric } from '@/types'

export type MetricCardBlockProps = {
  metric: Metric
  comparisonLabel?: string
}

function formatMetricValue(metric: Metric): string {
  if (metric.format === 'duration') return formatDuration(metric.value)
  return formatNumber(metric.value)
}

export function MetricCardBlock({ metric, comparisonLabel = 'vs previous period' }: MetricCardBlockProps) {
  const change = formatChange(metric.changeRate)
  const positive = (metric.changeRate ?? 0) > 0
  const negative = (metric.changeRate ?? 0) < 0

  return (
    <Card>
      <CardHeader>
        <CardDescription>{metric.label}</CardDescription>
        <CardTitle className="text-2xl tabular-nums">{formatMetricValue(metric)}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">
          <span className={positive ? 'text-foreground' : negative ? 'text-destructive' : undefined}>
            {change}
          </span>{' '}
          {comparisonLabel}
        </p>
      </CardContent>
    </Card>
  )
}

/** Standalone demo with fictional data. */
export function MetricCardBlockDemo() {
  const sample: Metric = {
    key: 'active_users',
    label: 'Active users',
    value: 1284,
    previousValue: 1090,
    changeRate: 0.178,
    format: 'number',
  }
  return (
    <div className="max-w-xs">
      <MetricCardBlock metric={sample} />
    </div>
  )
}
