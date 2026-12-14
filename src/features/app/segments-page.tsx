import { useCallback, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getSegments, getUsers } from '@/lib/api'
import { formatNumber } from '@/lib/analytics'
import { formatDate } from '@/lib/date'
import { useAsyncData } from '@/hooks/use-async'
import type { Segment } from '@/types'
import { AppPage, EmptyState, ErrorState } from './app-page'

function SegmentList({ segments }: { segments: Segment[] }) {
  if (segments.length === 0) {
    return <EmptyState title="No segments yet" message="Create segments in your own backend; this demo shows sample ones." />
  }

  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {segments.map((segment) => (
        <li key={segment.id}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base">{segment.name}</CardTitle>
                <Badge variant="secondary">{segment.kind}</Badge>
              </div>
              <CardDescription>{segment.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>
                <span className="font-medium tabular-nums">{formatNumber(segment.userCount)}</span>{' '}
                <span className="text-muted-foreground">users match</span>
              </p>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Conditions ({segment.match === 'all' ? 'match all' : 'match any'})
                </p>
                <ul className="space-y-1">
                  {segment.conditions.map((condition, index) => (
                    <li key={index} className="rounded-md bg-muted px-2 py-1 font-mono text-xs">
                      {condition.field} {condition.operator.replace(/_/g, ' ')}{' '}
                      {String(condition.value)}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">Updated {formatDate(segment.updatedAt.slice(0, 10))}</p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}

function UsersTable() {
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const load = useCallback(() => getUsers({ page, pageSize, search: search || undefined }), [page, search])
  const { state, reload } = useAsyncData(load)

  function applySearch() {
    setPage(1)
    setSearch(searchInput.trim())
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>People</CardTitle>
        <CardDescription>Fictional users from the demo workspace. Search by name or email.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="user-search">Search users</label>
          <Input
            id="user-search"
            className="h-11 max-w-sm"
            value={searchInput}
            placeholder="Search name or email"
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') applySearch() }}
          />
          <Button type="button" variant="outline" className="h-11" onClick={applySearch}>Search</Button>
        </div>

        {state.status === 'loading' && (
          <div className="space-y-2" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        )}

        {state.status === 'error' && <ErrorState message={state.error.message} onRetry={reload} />}

        {state.status === 'success' && state.data.items.length === 0 && (
          <EmptyState title="No users found" message="Try a different search." />
        )}

        {state.status === 'success' && state.data.items.length > 0 && (
          <div className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.data.items.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell><Badge variant="outline">{user.role}</Badge></TableCell>
                    <TableCell>
                      <Badge variant={user.status === 'active' ? 'secondary' : 'outline'}>{user.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {formatDate(user.createdAt.slice(0, 10))}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Page {state.data.page} of {state.data.totalPages} ({formatNumber(state.data.total)} users)
              </p>
              <div className="flex gap-2">
                <Button type="button" variant="outline" className="h-11" disabled={state.data.page <= 1} onClick={() => setPage((p) => p - 1)}>
                  Previous
                </Button>
                <Button type="button" variant="outline" className="h-11" disabled={state.data.page >= state.data.totalPages} onClick={() => setPage((p) => p + 1)}>
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function SegmentsPage() {
  const load = useCallback(() => getSegments(), [])
  const { state, reload } = useAsyncData(load)

  return (
    <AppPage
      title="Segments"
      description="Saved audience definitions and the teammates in this demo workspace."
    >
      {state.status === 'loading' && (
        <div className="grid gap-4 lg:grid-cols-3" aria-hidden="true">
          {[0, 1, 2].map((key) => <Skeleton key={key} className="h-44 w-full rounded-xl" />)}
        </div>
      )}
      {state.status === 'error' && <ErrorState message={state.error.message} onRetry={reload} />}
      {state.status === 'success' && <SegmentList segments={state.data} />}

      <UsersTable />
    </AppPage>
  )
}
