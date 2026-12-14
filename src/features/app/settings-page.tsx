import { useCallback, useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getCurrentUser, getPlans, getSubscription, getUsers, getWorkspace } from '@/lib/api'
import { formatDate } from '@/lib/date'
import { formatCurrencyMinor } from '@/lib/format'
import { useAsyncData } from '@/hooks/use-async'
import { cn } from '@/lib/utils'
import { AppPage, EmptyState, ErrorState } from './app-page'

type SettingsSection = 'workspace' | 'team' | 'api-keys' | 'billing'

const SECTIONS: Array<{ id: SettingsSection; label: string }> = [
  { id: 'workspace', label: 'Workspace' },
  { id: 'team', label: 'Team' },
  { id: 'api-keys', label: 'API keys' },
  { id: 'billing', label: 'Billing' },
]

type ApiKey = {
  id: string
  name: string
  prefix: string
  createdAt: string
  lastUsedAt: string | null
  revoked: boolean
}

/** Clearly fake keys. Never use a real secret in demo code. */
const INITIAL_KEYS: ApiKey[] = [
  { id: 'key_1', name: 'Local development', prefix: 'pk_demo_1234', createdAt: '2026-10-01', lastUsedAt: '2026-12-10', revoked: false },
  { id: 'key_2', name: 'CI (example)', prefix: 'pk_demo_abcd', createdAt: '2026-11-15', lastUsedAt: null, revoked: false },
]

function maskKey(prefix: string): string {
  return `${prefix}${'â€¢'.repeat(20)}`
}

function WorkspaceSection() {
  const loadWorkspace = useCallback(() => getWorkspace(), [])
  const loadUser = useCallback(() => getCurrentUser(), [])
  const workspace = useAsyncData(loadWorkspace)
  const user = useAsyncData(loadUser)

  if (workspace.state.status === 'loading' || user.state.status === 'loading') {
    return <Skeleton className="h-56 w-full rounded-xl" />
  }
  if (workspace.state.status === 'error') return <ErrorState message={workspace.state.error.message} onRetry={workspace.reload} />
  if (user.state.status === 'error') return <ErrorState message={user.state.error.message} onRetry={user.reload} />

  const ws = workspace.state.data
  const me = user.state.data

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workspace</CardTitle>
        <CardDescription>Demo workspace details. Changes are not saved (no backend).</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="ws-name" className="text-sm font-medium">Workspace name</label>
            <Input id="ws-name" className="h-11" defaultValue={ws.name} readOnly />
          </div>
          <div className="space-y-1">
            <label htmlFor="ws-slug" className="text-sm font-medium">Slug</label>
            <Input id="ws-slug" className="h-11" defaultValue={ws.slug} readOnly />
          </div>
          <div className="space-y-1">
            <label htmlFor="ws-timezone" className="text-sm font-medium">Time zone</label>
            <Input id="ws-timezone" className="h-11" defaultValue={ws.timeZone} readOnly />
            <p className="text-xs text-muted-foreground">Metrics are bucketed in this time zone; stored timestamps are UTC.</p>
          </div>
          <div className="space-y-1">
            <label htmlFor="ws-owner" className="text-sm font-medium">Signed in as</label>
            <Input id="ws-owner" className="h-11" defaultValue={`${me.name} (${me.email})`} readOnly />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          This is a demo. To persist settings, connect a backend in <code className="font-mono">src/lib/api</code>.
        </p>
      </CardContent>
    </Card>
  )
}

function TeamSection() {
  const load = useCallback(() => getUsers({ page: 1, pageSize: 100 }), [])
  const { state, reload } = useAsyncData(load)

  if (state.status === 'loading') return <Skeleton className="h-56 w-full rounded-xl" />
  if (state.status === 'error') return <ErrorState message={state.error.message} onRetry={reload} />

  const members = state.data.items.filter((user) => user.status !== 'invited')
  const invited = state.data.items.filter((user) => user.status === 'invited')

  return (
    <Card>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>Workspace members (simulated). Invites are not sent.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...members, ...invited].map((person) => (
              <TableRow key={person.id}>
                <TableCell className="font-medium">{person.name}</TableCell>
                <TableCell className="text-muted-foreground">{person.email}</TableCell>
                <TableCell>{person.role}</TableCell>
                <TableCell>
                  <Badge variant={person.status === 'active' ? 'secondary' : 'outline'}>{person.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {state.data.items.length === 0 && <EmptyState title="No team members" message="No users in this workspace." />}
      </CardContent>
      <CardFooter className="justify-between gap-3 border-t pt-4">
        <p className="text-xs text-muted-foreground">Inviting people requires a real backend and email provider.</p>
        <Button type="button" className="h-11" disabled aria-disabled="true">Invite member (demo)</Button>
      </CardFooter>
    </Card>
  )
}

function ApiKeysSection() {
  const [keys, setKeys] = useState<ApiKey[]>(INITIAL_KEYS)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  function createKey() {
    // Example only: deterministic-enough label, not a real secret.
    const suffix = String(keys.length + 1).padStart(4, '0')
    const next: ApiKey = {
      id: `key_${Date.now()}`,
      name: `New key ${keys.length + 1}`,
      prefix: `pk_demo_${suffix}`,
      createdAt: new Date().toISOString().slice(0, 10),
      lastUsedAt: null,
      revoked: false,
    }
    setKeys((current) => [next, ...current])
  }

  function revokeKey(id: string) {
    setKeys((current) => current.map((key) => (key.id === id ? { ...key, revoked: true } : key)))
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <CardTitle>API keys</CardTitle>
            <CardDescription>
              Example keys only. They are not real secrets and cannot access any service.
            </CardDescription>
          </div>
          <Button type="button" className="h-11" onClick={createKey}>Create example key</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div role="note" className="rounded-lg border border-dashed p-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Simulated.</span> Never paste real API keys into demo code or screenshots.
          In a real product, keys are created server-side and shown only once.
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Key</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Last used</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((key) => (
              <TableRow key={key.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {key.name}
                    {key.revoked && <Badge variant="outline">revoked</Badge>}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {revealed[key.id] ? `${key.prefix}_EXAMPLE_NOT_A_SECRET` : maskKey(key.prefix)}
                </TableCell>
                <TableCell className="text-muted-foreground">{formatDate(key.createdAt)}</TableCell>
                <TableCell className="text-muted-foreground">{key.lastUsedAt ? formatDate(key.lastUsedAt) : 'Never'}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-11"
                      onClick={() => setRevealed((current) => ({ ...current, [key.id]: !current[key.id] }))}
                    >
                      {revealed[key.id] ? 'Hide' : 'Reveal'}
                    </Button>
                    <Button type="button" variant="outline" className="h-11" disabled={key.revoked} onClick={() => revokeKey(key.id)}>
                      Revoke
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function BillingSection() {
  const loadSubscription = useCallback(() => getSubscription(), [])
  const loadPlans = useCallback(() => getPlans(), [])
  const subscription = useAsyncData(loadSubscription)
  const plans = useAsyncData(loadPlans)

  const planName = useMemo(() => {
    if (subscription.state.status !== 'success' || plans.state.status !== 'success') return null
    const sub = subscription.state.data
    return plans.state.data.find((plan) => plan.id === sub.planId)?.name ?? sub.planId
  }, [subscription.state, plans.state])

  if (subscription.state.status === 'loading' || plans.state.status === 'loading') {
    return <Skeleton className="h-56 w-full rounded-xl" />
  }
  if (subscription.state.status === 'error') return <ErrorState message={subscription.state.error.message} onRetry={subscription.reload} />
  if (plans.state.status === 'error') return <ErrorState message={plans.state.error.message} onRetry={plans.reload} />

  const sub = subscription.state.data

  return (
    <Card>
      <CardHeader>
        <CardTitle>Billing</CardTitle>
        <CardDescription>Simulated subscription. No real payments, invoices, or card details.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Plan</p>
            <p className="mt-1 text-sm font-medium">{planName}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Status</p>
            <p className="mt-1"><Badge variant="secondary">{sub.status}</Badge></p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Amount</p>
            <p className="mt-1 text-sm font-medium tabular-nums">
              {formatCurrencyMinor(sub.amountMinor, sub.currency)} / {sub.interval}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Seats</p>
            <p className="mt-1 text-sm font-medium tabular-nums">{sub.seats}</p>
          </div>
        </div>
        <Separator />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Current period</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatDate(sub.currentPeriodStart.slice(0, 10))} to {formatDate(sub.currentPeriodEnd.slice(0, 10))}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Cancellation</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {sub.cancelAtPeriodEnd ? 'Cancels at period end' : 'Renews automatically (simulated)'}
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          To accept real payments, connect a payment provider (e.g. Stripe) in your backend and replace the billing API.
        </p>
      </CardContent>
      <CardFooter className="gap-2 border-t pt-4">
        <Button type="button" variant="outline" className="h-11" disabled aria-disabled="true">Change plan (demo)</Button>
        <Button type="button" variant="ghost" className="h-11" disabled aria-disabled="true">Cancel subscription (demo)</Button>
      </CardFooter>
    </Card>
  )
}

export function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>('workspace')

  return (
    <AppPage
      title="Settings"
      description="Workspace settings, team, example API keys, and simulated billing for the Vigía demo."
    >
      <div className="flex flex-col gap-6 lg:flex-row">
        <nav aria-label="Settings sections" className="lg:w-48 lg:shrink-0">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {SECTIONS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={cn(
                    'inline-flex min-h-11 w-full items-center rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                    section === item.id
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                  aria-current={section === item.id ? 'page' : undefined}
                  onClick={() => setSection(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 flex-1">
          {section === 'workspace' && <WorkspaceSection />}
          {section === 'team' && <TeamSection />}
          {section === 'api-keys' && <ApiKeysSection />}
          {section === 'billing' && <BillingSection />}
        </div>
      </div>
    </AppPage>
  )
}
