import type { Currency, EntityId, IsoDateTime, TimeZone } from './common'

export type WorkspaceRole = 'owner' | 'admin' | 'member' | 'viewer'

export type Workspace = {
  id: EntityId
  name: string
  /** URL-friendly identifier. Fictional in the demo. */
  slug: string
  createdAt: IsoDateTime
  /** Time zone used to bucket metrics by day. UTC is stored in every entity. */
  timeZone: TimeZone
  /** Seats included in the current plan. */
  seats: number
}

export type UserStatus = 'active' | 'invited' | 'disabled'

export type User = {
  id: EntityId
  workspaceId: EntityId
  name: string
  email: string
  role: WorkspaceRole
  status: UserStatus
  createdAt: IsoDateTime
  lastActiveAt: IsoDateTime | null
}

export type PlanId = 'free' | 'starter' | 'growth' | 'enterprise'

export type BillingInterval = 'month' | 'year'

export type Plan = {
  id: PlanId
  name: string
  description: string
  /** Price in minor units (cents) per month, billed monthly. 0 for free plans. */
  monthlyPriceMinor: number
  /** Price in minor units (cents) per month, billed yearly. 0 for free plans. */
  yearlyPriceMinor: number
  currency: Currency
  seatsIncluded: number
  /** Monthly tracked events included, or null when unlimited. */
  eventLimitPerMonth: number | null
  features: string[]
}

export type SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'canceled'

export type Subscription = {
  id: EntityId
  workspaceId: EntityId
  planId: PlanId
  status: SubscriptionStatus
  interval: BillingInterval
  seats: number
  /** Total charged per interval in minor units (cents). */
  amountMinor: number
  currency: Currency
  currentPeriodStart: IsoDateTime
  currentPeriodEnd: IsoDateTime
  cancelAtPeriodEnd: boolean
  trialEndsAt: IsoDateTime | null
}
