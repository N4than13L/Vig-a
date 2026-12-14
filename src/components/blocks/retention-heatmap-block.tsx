/**
 * RetentionHeatmapBlock
 * Dependencies: @/components/ui/card, @/components/ui/table, @/lib/analytics (formatNumber/formatPercent), @/lib/date (formatDate), @/lib/utils (cn)
 * Copy-paste: copy this file and the listed dependencies. Pass rows via props.
 * Accessibility: values are shown as text; color is only reinforcement.
 */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatNumber, formatPercent } from '@/lib/analytics'
import { formatDate } from '@/lib/date'
import { cn } from '@/lib/utils'

export type RetentionCell = { period: number; retainedUsers: number; rate: number }
export type RetentionRow = {
  id: string
  label: string
  startedAt: string
  size: number
  points: RetentionCell[]
}

export type RetentionHeatmapBlockProps = {
  title: string
  description?: string
  periodCount: number
  rows: RetentionRow[]
}

function cellClassName(rate: number): string {
  if (rate >= 0.5) return 'bg-chart-2/25 text-foreground'
  if (rate >= 0.25) return 'bg-chart-2/15 text-foreground'
  if (rate > 0) return 'bg-chart-2/5 text-foreground'
  return 'text-muted-foreground'
}

export function RetentionHeatmapBlock({ title, description, periodCount, rows }: RetentionHeatmapBlockProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <Table>
          <caption className="sr-only">Cohort retention rates by period</caption>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[140px]">Cohort</TableHead>
              <TableHead className="text-right">Users</TableHead>
              {Array.from({ length: periodCount + 1 }, (_, period) => (
                <TableHead key={period} className="text-right">Week {period}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">
                  <span className="block">{formatDate(row.startedAt)}</span>
                  <span className="block text-xs font-normal text-muted-foreground">{row.label}</span>
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatNumber(row.size)}</TableCell>
                {Array.from({ length: periodCount + 1 }, (_, period) => {
                  const point = row.points.find((candidate) => candidate.period === period)
                  if (!point) {
                    return <TableCell key={period} className="text-right tabular-nums text-muted-foreground">—</TableCell>
                  }
                  return (
                    <TableCell key={period} className={cn('text-right tabular-nums', cellClassName(point.rate))}>
                      <span className="block">{formatPercent(point.rate, 0)}</span>
                      <span className="block text-[11px] font-normal opacity-80">
                        {formatNumber(point.retainedUsers)}/{formatNumber(row.size)}
                      </span>
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

/** Standalone demo with fictional data. */
export function RetentionHeatmapBlockDemo() {
  return (
    <RetentionHeatmapBlock
      title="Weekly retention"
      description="Sample cohort (fictional data)."
      periodCount={2}
      rows={[{
        id: 'c1',
        label: 'Week of 2026-06-01',
        startedAt: '2026-06-01',
        size: 20,
        points: [
          { period: 0, retainedUsers: 20, rate: 1 },
          { period: 1, retainedUsers: 9, rate: 0.45 },
          { period: 2, retainedUsers: 5, rate: 0.25 },
        ],
      }]}
    />
  )
}
