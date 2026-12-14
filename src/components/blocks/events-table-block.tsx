/**
 * EventsTableBlock
 * Dependencies: @/components/ui/badge, @/components/ui/table, @/lib/date (formatDateTime), @/types (Event)
 * Copy-paste: copy this file and the listed dependencies. Pass Event[] via props.
 */
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatDateTime } from '@/lib/date'
import type { Event } from '@/types'

export type EventsTableBlockProps = {
  events: Event[]
  /** Time zone label shown in the header; timestamps are formatted in this zone. */
  timeZone?: string
}

function formatEventName(name: string): string {
  return name.replace(/_/g, ' ')
}

export function EventsTableBlock({ events, timeZone = 'UTC' }: EventsTableBlockProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          <TableHead>Path</TableHead>
          <TableHead>Device</TableHead>
          <TableHead>Source</TableHead>
          <TableHead className="text-right">Time ({timeZone})</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => (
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
              {formatDateTime(event.timestamp, timeZone)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Standalone demo with fictional data. */
export function EventsTableBlockDemo() {
  const sample: Event[] = [{
    id: 'evt_demo',
    workspaceId: 'ws_demo',
    userId: 'usr_demo',
    sessionId: 'ses_demo',
    name: 'page_view',
    timestamp: '2026-06-01T10:00:00.000Z',
    properties: {},
    context: { device: 'desktop', countryCode: 'ES', browser: 'Chrome', path: '/app/overview', source: 'direct' },
  }]
  return <EventsTableBlock events={sample} />
}
