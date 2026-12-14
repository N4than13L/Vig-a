import { useCallback, useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getOverviewReport } from '@/lib/api'
import { formatChange, formatDuration, formatNumber, resolveDateRangePreset } from '@/lib/analytics'
import { formatDate } from '@/lib/date'
import { useAsyncData } from '@/hooks/use-async'
import type { DateRangePreset, Metric } from '@/types'
import { AppPage, EmptyState, ErrorState } from './app-page'
import { DateRangeSelect } from './date-range-select'

const chartConfig = {
  activeUsers: { label: 'Active users', color: 'var(--color-chart-2)' },
  events: { label: 'Events', color: 'var(--color-chart-4)' },
} satisfies ChartConfig

function formatMetricValue(metric: Metric): string {
  if (metric.format === 'duration') return formatDuration(metric.value)
  return formatNumber(metric.value)
}

function MetricCards({ metrics }: { metrics: Metric[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map((metric) => {
        const change = formatChange(metric.changeRate)
        const positive = (metric.changeRate ?? 0) > 0
        const negative = (metric.changeRate ?? 0) < 0
        return (
          <li key={metric.key}>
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
                  vs previous period
                </p>
              </CardContent>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}

function OverviewSkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="rounded-xl border p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-8 w-20" />
            <Skeleton className="mt-3 h-3 w-32" />
          </div>
        ))}
      </div>
      <Skeleton className="h-72 w-full rounded-xl" />
    </div>
  )
}

export function OverviewPage() {
  const [preset, setPreset] = useState<Exclude<DateRangePreset, 'custom'>>('last_30_days')
  const range = useMemo(() => resolveDateRangePreset(preset, 'UTC'), [preset])
  const load = useCallback(() => getOverviewReport(range), [range])
  const { state, reload } = useAsyncData(load)

  return (
    <AppPage
      title="Overview"
      description="How teams are using the workspace. Metrics compare the selected range to the previous period of the same length."
      actions={<DateRangeSelect value={preset} onChange={setPreset} />}
    >
      {state.status === 'loading' && <OverviewSkeleton />}

      {state.status === 'error' && (
        <ErrorState message={state.error.message} onRetry={reload} />
      )}

      {state.status === 'success' && state.data.metrics.every((metric) => metric.value === 0) && (
        <EmptyState
          title="No activity in this range"
          message="Try a longer date range to see the demo metrics."
        />
      )}

      {state.status === 'success' && !state.data.metrics.every((metric) => metric.value === 0) && (
        <div className="space-y-6">
          <MetricCards metrics={state.data.metrics} />

          <Card>
            <CardHeader>
              <CardTitle>Daily activity</CardTitle>
              <CardDescription>
                Active users and events per day, {formatDate(range.from)} to {formatDate(range.to)} (UTC).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ChartContainer config={chartConfig} className="h-72 w-full">
                <AreaChart data={state.data.activeUsersSeries.map((point, index) => ({
                  date: point.date,
                  activeUsers: point.value,
                  events: state.data.eventsSeries[index]?.value ?? 0,
                }))} margin={{ left: 12, right: 12, top: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    minTickGap={32}
                    tickFormatter={(value: string) => value.slice(5)}
                  />
                  <YAxis tickLine={false} axisLine={false} width={40} />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent labelFormatter={(label) => formatDate(String(label))} />}
                  />
                  <Area dataKey="activeUsers" type="monotone" stroke="var(--color-activeUsers)" fill="var(--color-activeUsers)" fillOpacity={0.15} isAnimationActive={false} />
                  <Area dataKey="events" type="monotone" stroke="var(--color-events)" fill="var(--color-events)" fillOpacity={0.08} isAnimationActive={false} />
                </AreaChart>
              </ChartContainer>

              {/* Text alternative for screen readers and for people who can't read the chart. */}
              <details className="rounded-lg border bg-muted/30 px-4 py-3">
                <summary className="cursor-pointer text-sm font-medium">View data as a table</summary>
                <div className="mt-3">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Active users</TableHead>
                        <TableHead className="text-right">Events</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {state.data.activeUsersSeries.map((point, index) => (
                        <TableRow key={point.date}>
                          <TableCell>{formatDate(point.date)}</TableCell>
                          <TableCell className="text-right tabular-nums">{formatNumber(point.value)}</TableCell>
                          <TableCell className="text-right tabular-nums">{formatNumber(state.data.eventsSeries[index]?.value ?? 0)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </details>
            </CardContent>
          </Card>
        </div>
      )}
    </AppPage>
  )
}
