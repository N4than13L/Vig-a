import { useCallback, useState } from 'react'
import { Check } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { getPlans } from '@/lib/api'
import { formatCurrencyMinor } from '@/lib/format'
import { useAsyncData } from '@/hooks/use-async'
import type { Plan } from '@/types'
import { PlaceholderNote } from './placeholder-note'

type BillingInterval = 'monthly' | 'yearly'

function priceLabel(plan: Plan, interval: BillingInterval): string {
  const amount = interval === 'monthly' ? plan.monthlyPriceMinor : plan.yearlyPriceMinor
  if (amount === 0) return 'Free'
  return formatCurrencyMinor(amount, plan.currency)
}

function PlanCards({ plans, interval }: { plans: readonly Plan[]; interval: BillingInterval }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {plans.map((plan) => {
        const isFree = plan.monthlyPriceMinor === 0
        return (
          <li key={plan.id} className="h-full">
            <Card
              className={`h-full ${plan.id === 'growth' ? 'ring-2 ring-foreground/20' : ''}`}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{plan.name}</CardTitle>
                  {plan.id === 'growth' && <Badge variant="secondary">Sample pick</Badge>}
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <div>
                  <p className="text-3xl font-semibold tracking-tight">
                    {priceLabel(plan, interval)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {isFree
                      ? 'No card required'
                      : interval === 'monthly'
                        ? 'per month, billed monthly'
                        : 'per month, billed yearly'}
                  </p>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild variant={plan.id === 'growth' ? 'default' : 'outline'} className="h-11 w-full">
                  <Link to="/signup">{isFree ? 'Create an account' : `Choose ${plan.name}`}</Link>
                </Button>
              </CardFooter>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}

function PricingSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="space-y-3 rounded-xl border p-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-9 w-20" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-11 w-full" />
        </div>
      ))}
    </div>
  )
}

export function PricingPage() {
  const [interval, setInterval] = useState<BillingInterval>('monthly')
  const loadPlans = useCallback(() => getPlans(), [])
  const { state, reload } = useAsyncData(loadPlans)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:py-20">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Pricing</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Simple plans for growing teams
        </h1>
        <p className="mt-4 text-base text-pretty text-muted-foreground">
          Sample plans for a team-collaboration analytics product. Loaded from demo data — no card, no real payment.
        </p>
      </header>

      <div className="mt-6 max-w-2xl">
        <PlaceholderNote>
          Plan names, prices and limits are sample values. Replace them with your own offer.
        </PlaceholderNote>
      </div>

      <div
        role="group"
        aria-label="Billing interval"
        className="mt-8 inline-flex rounded-lg border p-1"
      >
        <Button
          type="button"
          variant={interval === 'monthly' ? 'secondary' : 'ghost'}
          className="h-9"
          aria-pressed={interval === 'monthly'}
          onClick={() => setInterval('monthly')}
        >
          Monthly
        </Button>
        <Button
          type="button"
          variant={interval === 'yearly' ? 'secondary' : 'ghost'}
          className="h-9"
          aria-pressed={interval === 'yearly'}
          onClick={() => setInterval('yearly')}
        >
          Yearly
        </Button>
      </div>

      <div className="mt-8" aria-live="polite" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && <PricingSkeleton />}

        {state.status === 'error' && (
          <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4">
            <p className="text-sm font-medium text-destructive">Plans could not be loaded.</p>
            <p className="mt-1 text-sm text-muted-foreground">{state.error.message}</p>
            <Button type="button" variant="outline" className="mt-3 h-11" onClick={reload}>
              Try again
            </Button>
          </div>
        )}

        {state.status === 'success' && <PlanCards plans={state.data} interval={interval} />}
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        All amounts are shown in EUR, before tax. Questions?{' '}
        <Link to="/faq" className="font-medium text-foreground underline underline-offset-4">
          Read the FAQ
        </Link>
        .
      </p>
    </div>
  )
}
