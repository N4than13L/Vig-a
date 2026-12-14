/**
 * FunnelChartBlock
 * Dependencies: @/components/ui/card, @/components/ui/table, @/lib/analytics (formatNumber/formatPercent)
 * Copy-paste: copy this file and the listed dependencies. Pass step results via props.
 * Accessibility: bars are decorative (aria-hidden); the table is the text alternative.
 */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatNumber, formatPercent } from '@/lib/analytics'

export type FunnelChartStep = {
  id: string
  label: string
  users: number
  conversionFromFirst: number
  conversionFromPrevious: number | null
  dropOff: number
}

export type FunnelChartBlockProps = {
  title: string
  description?: string
  steps: FunnelChartStep[]
}

export function FunnelChartBlock({ title, description, steps }: FunnelChartBlockProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3" aria-hidden="true">
          {steps.map((step, index) => (
            <div key={step.id} className="space-y-1">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium">{index + 1}. {step.label}</span>
                <span className="tabular-nums text-muted-foreground">
                  {formatNumber(step.users)} users · {formatPercent(step.conversionFromFirst)}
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
            {steps.map((step, index) => (
              <TableRow key={step.id}>
                <TableCell className="font-medium">{index + 1}. {step.label}</TableCell>
                <TableCell className="text-right tabular-nums">{formatNumber(step.users)}</TableCell>
                <TableCell className="text-right tabular-nums">{formatPercent(step.conversionFromFirst)}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {step.conversionFromPrevious === null ? '—' : formatPercent(step.conversionFromPrevious)}
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatNumber(step.dropOff)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

/** Standalone demo with fictional data. */
export function FunnelChartBlockDemo() {
  return (
    <FunnelChartBlock
      title="Signup to activation"
      description="Sample funnel (fictional data)."
      steps={[
        { id: 's1', label: 'Sign up', users: 120, conversionFromFirst: 1, conversionFromPrevious: null, dropOff: 0 },
        { id: 's2', label: 'Create project', users: 72, conversionFromFirst: 0.6, conversionFromPrevious: 0.6, dropOff: 48 },
        { id: 's3', label: 'Invite teammate', users: 31, conversionFromFirst: 0.258, conversionFromPrevious: 0.431, dropOff: 41 },
      ]}
    />
  )
}
