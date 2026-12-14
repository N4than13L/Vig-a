/**
 * PricingTableBlock
 * Dependencies: react, @/components/ui/badge, @/components/ui/button, @/components/ui/card, lucide-react (Check), @/lib/format (formatCurrencyMinor), @/types (Plan)
 * Copy-paste: copy this file and the listed dependencies. Pass plans via props.
 * The CTA renders a button; wire `onSelectPlan` to your own navigation/checkout.
 */
import { useState } from 'react'
import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrencyMinor } from '@/lib/format'
import type { Plan } from '@/types'

export type BillingInterval = 'monthly' | 'yearly'

export type PricingTableBlockProps = {
  plans: readonly Plan[]
  interval: BillingInterval
  onIntervalChange: (interval: BillingInterval) => void
  onSelectPlan?: (plan: Plan) => void
  recommendedPlanId?: string
}

function priceLabel(plan: Plan, interval: BillingInterval): string {
  const amount = interval === 'monthly' ? plan.monthlyPriceMinor : plan.yearlyPriceMinor
  if (amount === 0) return 'Free'
  return formatCurrencyMinor(amount, plan.currency)
}

export function PricingTableBlock({
  plans,
  interval,
  onIntervalChange,
  onSelectPlan,
  recommendedPlanId,
}: PricingTableBlockProps) {
  return (
    <div className="space-y-6">
      <div role="group" aria-label="Billing interval" className="inline-flex rounded-lg border p-1">
        {(['monthly', 'yearly'] as const).map((value) => (
          <Button
            key={value}
            type="button"
            variant={interval === value ? 'secondary' : 'ghost'}
            className="h-9"
            aria-pressed={interval === value}
            onClick={() => onIntervalChange(value)}
          >
            {value === 'monthly' ? 'Monthly' : 'Yearly'}
          </Button>
        ))}
      </div>

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const isFree = plan.monthlyPriceMinor === 0
          const recommended = plan.id === recommendedPlanId
          return (
            <li key={plan.id} className="h-full">
              <Card className={recommended ? 'h-full ring-2 ring-foreground/20' : 'h-full'}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{plan.name}</CardTitle>
                    {recommended && <Badge variant="secondary">Recommended</Badge>}
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4">
                  <div>
                    <p className="text-3xl font-semibold tracking-tight">{priceLabel(plan, interval)}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {isFree ? 'No card required' : interval === 'monthly' ? 'per month, billed monthly' : 'per month, billed yearly'}
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    type="button"
                    variant={recommended ? 'default' : 'outline'}
                    className="h-11 w-full"
                    onClick={() => onSelectPlan?.(plan)}
                  >
                    {isFree ? 'Get started' : `Choose ${plan.name}`}
                  </Button>
                </CardFooter>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Standalone demo with fictional data. */
export function PricingTableBlockDemo() {
  const [interval, setInterval] = useState<BillingInterval>('monthly')
  const plans: Plan[] = [{
    id: 'starter',
    name: 'Starter',
    description: 'For small projects.',
    monthlyPriceMinor: 0,
    yearlyPriceMinor: 0,
    currency: 'EUR',
    seatsIncluded: 2,
    eventLimitPerMonth: 10_000,
    features: ['1 project', 'Basic reports'],
  }]
  return <PricingTableBlock plans={plans} interval={interval} onIntervalChange={setInterval} recommendedPlanId="starter" />
}

