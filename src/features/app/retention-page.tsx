import { useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getRetentionReport } from '@/lib/api'
import { formatNumber, formatPercent } from '@/lib/analytics'
import { formatDate } from '@/lib/date'
import { useAsyncData } from '@/hooks/use-async'
import { cn } from '@/lib/utils'
import { AppPage, EmptyState, ErrorState } from './app-page'

function cellClassName(rate: number, hasValue: boolean): string {
  if (!hasValue) return 'text-muted-foreground'
  // Color is only a reinforcement; the percentage value is always shown as text.
  if (rate >= 0.5) return 'bg-chart-2/25 text-foreground'
  if (rate >= 0.25) return 'bg-chart-2/15 text-foreground'
  if (rate > 0) return 'bg-chart-2/5 text-foreground'
  return 'text-muted-foreground'
}

export function RetentionPage() {
  const load = useCallback(() => getRetentionReport(), [])
  const { state, reload } = useAsyncData(load)

  return (
    <AppPage
      title="Retention"
      description="Weekly cohorts. Each cell shows the share of teammates who came back during that week after signup."
    >
      {state.status === 'loading' && <Skeleton className="h-72 w-full rounded-xl" />}

      {state.status === 'error' && <ErrorState message={state.error.message} onRetry={reload} />}

      {state.status === 'success' && state.data.rows.length === 0 && (
        <EmptyState title="No cohorts yet" message="Cohorts will appear once users sign up." />
      )}

      {state.status === 'success' && state.data.rows.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Weekly retention cohorts</CardTitle>
            <CardDescription>
              Period 0 is the signup week. Later periods show returning activity in the following 7-day windows.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <caption className="sr-only">Weekly cohort retention rates by period</caption>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[140px]">Cohort</TableHead>
                  <TableHead className="text-right">Users</TableHead>
                  {Array.from({ length: state.data.periodCount + 1 }, (_, period) => (
                    <TableHead key={period} className="text-right">
                      Week {period}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.data.rows.map((row) => (
                  <TableRow key={row.cohort.id}>
                    <TableCell className="font-medium">
                      <span className="block">{formatDate(row.cohort.startedAt)}</span>
                      <span className="block text-xs font-normal text-muted-foreground">{row.cohort.name}</span>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(row.cohort.size)}</TableCell>
                    {Array.from({ length: state.data.periodCount + 1 }, (_, period) => {
                      const point = row.points.find((candidate) => candidate.period === period)
                      if (!point) {
                        return (
                          <TableCell key={period} className="text-right tabular-nums text-muted-foreground">
                            â€”
                          </TableCell>
                        )
                      }
                      return (
                        <TableCell
                          key={period}
                          className={cn('text-right tabular-nums', cellClassName(point.rate, true))}
                        >
                          <span className="block">{formatPercent(point.rate, 0)}</span>
                          <span className="block text-[11px] font-normal opacity-80">
                            {formatNumber(point.retainedUsers)}/{formatNumber(row.cohort.size)}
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
      )}
    </AppPage>
  )
}
