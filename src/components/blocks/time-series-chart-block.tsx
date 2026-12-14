/**
 * TimeSeriesChartBlock
 * Dependencies: recharts, @/components/ui/chart, @/components/ui/card, @/components/ui/table,
 *   @/lib/date (formatDate), @/lib/analytics (formatNumber), @/types (TimeSeriesPoint)
 * Copy-paste: copy this file and the listed dependencies. Data is passed via props.
 * Accessibility: includes a "View data as a table" disclosure as a text alternative.
 */
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatNumber } from '@/lib/analytics'
import { formatDate } from '@/lib/date'
import type { TimeSeriesPoint } from '@/types'

export type TimeSeriesChartBlockProps = {
  title: string
  description: string
  series: Array<{ key: string; label: string; color: string; points: TimeSeriesPoint[] }>
  /** Format the X axis / tooltip label. Defaults to formatDate (UTC). */
  formatLabel?: (date: string) => string
}

export function TimeSeriesChartBlock({
  title,
  description,
  series,
  formatLabel = formatDate,
}: TimeSeriesChartBlockProps) {
  const config = Object.fromEntries(
    series.map((item) => [item.key, { label: item.label, color: item.color }]),
  ) satisfies ChartConfig

  const first = series[0]?.points ?? []
  const data = first.map((point, index) => {
    const row: Record<string, string | number> = { date: point.date }
    for (const item of series) row[item.key] = item.points[index]?.value ?? 0
    return row
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ChartContainer config={config} className="h-72 w-full">
          <AreaChart data={data} margin={{ left: 12, right: 12, top: 8 }}>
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
              content={<ChartTooltipContent labelFormatter={(label) => formatLabel(String(label))} />}
            />
            {series.map((item, index) => (
              <Area
                key={item.key}
                dataKey={item.key}
                type="monotone"
                stroke={`var(--color-${item.key})`}
                fill={`var(--color-${item.key})`}
                fillOpacity={index === 0 ? 0.15 : 0.08}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
        </ChartContainer>

        <details className="rounded-lg border bg-muted/30 px-4 py-3">
          <summary className="cursor-pointer text-sm font-medium">View data as a table</summary>
          <div className="mt-3">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  {series.map((item) => (
                    <TableHead key={item.key} className="text-right">{item.label}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row) => (
                  <TableRow key={String(row.date)}>
                    <TableCell>{formatLabel(String(row.date))}</TableCell>
                    {series.map((item) => (
                      <TableCell key={item.key} className="text-right tabular-nums">
                        {formatNumber(Number(row[item.key] ?? 0))}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </details>
      </CardContent>
    </Card>
  )
}

/** Standalone demo with fictional data. */
export function TimeSeriesChartBlockDemo() {
  const points = [
    { date: '2026-06-01', value: 12 },
    { date: '2026-06-02', value: 18 },
    { date: '2026-06-03', value: 15 },
    { date: '2026-06-04', value: 22 },
    { date: '2026-06-05', value: 27 },
  ]
  return (
    <TimeSeriesChartBlock
      title="Daily activity"
      description="Sample series (fictional data)."
      series={[{ key: 'activeUsers', label: 'Active users', color: 'var(--color-chart-2)', points }]}
    />
  )
}
