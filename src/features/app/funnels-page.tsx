import { useCallback, useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getFunnelReport, getFunnels } from '@/lib/api'
import { formatNumber, formatPercent, resolveDateRangePreset } from '@/lib/analytics'
import { formatDate } from '@/lib/date'
import { useAsyncData } from '@/hooks/use-async'
import type { DateRangePreset } from '@/types'
import { AppPage, EmptyState, ErrorState } from './app-page'
import { DateRangeSelect } from './date-range-select'

export function FunnelsPage() {
  const [preset, setPreset] = useState<Exclude<DateRangePreset, 'custom'>>('last_30_days')
  const [funnelId, setFunnelId] = useState<string | null>(null)

  const range = useMemo(() => resolveDateRangePreset(preset, 'UTC'), [preset])
  const loadFunnels = useCallback(() => getFunnels(), [])
  const funnelsState = useAsyncData(loadFunnels)

  const selectedFunnel = funnelsState.state.status === 'success'
    ? funnelsState.state.data.find((funnel) => funnel.id === funnelId) ?? funnelsState.state.data[0] ?? null
    : null
  const activeFunnelId = selectedFunnel?.id ?? null

  const loadReport = useCallback(() => {
    if (!activeFunnelId) return Promise.resolve(null)
    return getFunnelReport(activeFunnelId, range)
  }, [activeFunnelId, range])
  const reportState = useAsyncData(loadReport)

  return (
    <AppPage
      title="Funnels"
      description="See how many users complete each activation step in order, within the conversion window."
      actions={<DateRangeSelect value={preset} onChange={setPreset} />}
    >
      {funnelsState.state.status === 'loading' && <Skeleton className="h-48 w-full rounded-xl" />}

      {funnelsState.state.status === 'error' && (
        <ErrorState message={funnelsState.state.error.message} onRetry={funnelsState.reload} />
      )}

      {funnelsState.state.status === 'success' && funnelsState.state.data.length === 0 && (
        <EmptyState title="No funnels yet" message="Funnels will appear here once they are defined." />
      )}

      {funnelsState.state.status === 'success' && funnelsState.state.data.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-xs font-medium text-muted-foreground">Funnel</span>
              <Select value={funnelId || selectedFunnel?.id} onValueChange={setFunnelId}>
                <SelectTrigger className="h-11 w-full sm:w-[320px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {funnelsState.state.data.map((funnel) => (
                    <SelectItem key={funnel.id} value={funnel.id}>{funnel.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            {selectedFunnel && (
              <p className="text-sm text-muted-foreground">
                Conversion window: <span className="font-medium text-foreground">{selectedFunnel.conversionWindowDays} days</span>
                {' Â· '}
                {formatDate(range.from)} to {formatDate(range.to)} (UTC)
              </p>
            )}
          </div>

          {reportState.state.status === 'loading' && <Skeleton className="h-64 w-full rounded-xl" />}

          {reportState.state.status === 'error' && (
            <ErrorState message={reportState.state.error.message} onRetry={reportState.reload} />
          )}

          {reportState.state.status === 'success' && reportState.state.data && reportState.state.data.result.totalEntered === 0 && (
            <EmptyState
              title="No funnel entries in this range"
              message="No users completed the first step during the selected dates. Try a longer range."
            />
          )}

          {reportState.state.status === 'success' && reportState.state.data && reportState.state.data.result.totalEntered > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>{reportState.state.data.funnel.name}</CardTitle>
                <CardDescription>
                  {reportState.state.data.funnel.description} Overall conversion:{' '}
                  <span className="font-medium text-foreground">
                    {formatPercent(reportState.state.data.result.overallConversionRate)}
                  </span>{' '}
                  ({formatNumber(reportState.state.data.result.totalCompleted)} of{' '}
                  {formatNumber(reportState.state.data.result.totalEntered)} users).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Visual bars; the table below is the accessible/text alternative. */}
                <div className="space-y-3" aria-hidden="true">
                  {reportState.state.data.result.steps.map((step, index) => (
                    <div key={step.stepId} className="space-y-1">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium">
                          {index + 1}. {step.label}
                        </span>
                        <span className="tabular-nums text-muted-foreground">
                          {formatNumber(step.users)} users Â· {formatPercent(step.conversionFromFirst)}
                        </span>
                      </div>
                      <div className="h-9 rounded-md bg-muted">
                        <div
                          className="flex h-9 min-w-2 items-center rounded-md bg-chart-2 px-2 text-xs font-medium text-primary-foreground"
                          style={{ width: `${Math.max(step.conversionFromFirst * 100, step.users > 0 ? 2 : 0)}%` }}
                        >
                          {step.conversionFromFirst >= 0.12 ? formatPercent(step.conversionFromFirst) : ''}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Table>
                  <caption className="sr-only">Funnel step conversion</caption>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Step</TableHead>
                      <TableHead className="text-right">Users</TableHead>
                      <TableHead className="text-right">Conversion</TableHead>
                      <TableHead className="text-right">From previous</TableHead>
                      <TableHead className="text-right">Drop-off</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reportState.state.data.result.steps.map((step, index) => (
                      <TableRow key={step.stepId}>
                        <TableCell className="font-medium">{index + 1}. {step.label}</TableCell>
                        <TableCell className="text-right tabular-nums">{formatNumber(step.users)}</TableCell>
                        <TableCell className="text-right tabular-nums">{formatPercent(step.conversionFromFirst)}</TableCell>
                        <TableCell className="text-right tabular-nums">
                          {step.conversionFromPrevious === null ? 'â€”' : formatPercent(step.conversionFromPrevious)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">{formatNumber(step.dropOff)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </AppPage>
  )
}
