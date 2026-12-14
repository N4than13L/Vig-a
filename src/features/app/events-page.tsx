import { useCallback, useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { getEvents } from '@/lib/api'
import { resolveDateRangePreset } from '@/lib/analytics'
import { formatDateTime } from '@/lib/date'
import { useAsyncData } from '@/hooks/use-async'
import type { DateRangePreset, EventType } from '@/types'
import { AppPage, EmptyState, ErrorState } from './app-page'
import { DateRangeSelect } from './date-range-select'

const EVENT_TYPES: EventType[] = [
  'page_view',
  'sign_up',
  'login',
  'project_created',
  'report_created',
  'invite_sent',
  'export_downloaded',
  'upgrade_clicked',
  'subscription_started',
  'subscription_canceled',
]

const PAGE_SIZE = 20

function formatEventName(name: EventType): string {
  return name.replace(/_/g, ' ')
}

export function EventsPage() {
  const [preset, setPreset] = useState<Exclude<DateRangePreset, 'custom'>>('last_30_days')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [type, setType] = useState<EventType | 'all'>('all')
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest')
  const [page, setPage] = useState(1)

  const range = useMemo(() => resolveDateRangePreset(preset, 'UTC'), [preset])

  const load = useCallback(
    () =>
      getEvents({
        page,
        pageSize: PAGE_SIZE,
        search: search || undefined,
        types: type === 'all' ? undefined : [type],
        from: range.from,
        to: range.to,
      }),
    [page, search, type, range],
  )
  const { state, reload } = useAsyncData(load)

  function applySearch() {
    setPage(1)
    setSearch(searchInput.trim())
  }

  return (
    <AppPage
      title="Events"
      description="Browse product events from the demo workspace (sign-ups, projects, invites, and more)."
      actions={<DateRangeSelect value={preset} onChange={(next) => { setPreset(next); setPage(1) }} />}
    >
      <div className="flex flex-col gap-3 rounded-xl border p-4 md:flex-row md:items-end">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label htmlFor="event-search" className="text-xs font-medium text-muted-foreground">Search</label>
          <div className="flex gap-2">
            <Input
              id="event-search"
              className="h-11"
              value={searchInput}
              placeholder="Event name, path, or session id"
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') applySearch() }}
            />
            <Button type="button" variant="outline" className="h-11" onClick={applySearch}>Search</Button>
          </div>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-xs font-medium text-muted-foreground">Event type</span>
          <Select value={type} onValueChange={(value) => { setType(value as EventType | 'all'); setPage(1) }}>
            <SelectTrigger className="h-11 w-full md:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              {EVENT_TYPES.map((eventType) => (
                <SelectItem key={eventType} value={eventType}>{formatEventName(eventType)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-xs font-medium text-muted-foreground">Sort</span>
          <Select value={sort} onValueChange={(value) => setSort(value as 'newest' | 'oldest')}>
            <SelectTrigger className="h-11 w-full md:w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectContent>
          </Select>
        </label>
      </div>

      {state.status === 'loading' && (
        <div className="space-y-2" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-12 w-full" />)}
        </div>
      )}

      {state.status === 'error' && <ErrorState message={state.error.message} onRetry={reload} />}

      {state.status === 'success' && state.data.items.length === 0 && (
        <EmptyState title="No events found" message="Try a different search, event type, or date range." />
      )}

      {state.status === 'success' && state.data.items.length > 0 && (() => {
        const items = sort === 'newest' ? state.data.items : [...state.data.items].reverse()
        return (
          <div className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Path</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead className="text-right">Time (UTC)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{formatEventName(event.name)}</span>
                        <span className="text-xs text-muted-foreground">{event.sessionId}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{event.context.path}</TableCell>
                    <TableCell><Badge variant="secondary">{event.context.device}</Badge></TableCell>
                    <TableCell className="text-muted-foreground">{event.context.source}</TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {formatDateTime(event.timestamp, 'UTC')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {(state.data.page - 1) * state.data.pageSize + 1}â€“
                {Math.min(state.data.page * state.data.pageSize, state.data.total)} of {state.data.total}
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="h-11"
                  disabled={state.data.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11"
                  disabled={state.data.page >= state.data.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )
      })()}
    </AppPage>
  )
}
