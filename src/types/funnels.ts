import type { EntityId, IsoDateTime } from './common'
import type { EventType } from './events'

export type FunnelStep = {
  id: EntityId
  /** Label shown in the funnel, e.g. "Sign up". */
  label: string
  /** Event that completes this step. */
  eventName: EventType
}

export type Funnel = {
  id: EntityId
  workspaceId: EntityId
  name: string
  description: string
  steps: FunnelStep[]
  /** Users must complete every step within this many days. */
  conversionWindowDays: number
  createdAt: IsoDateTime
  updatedAt: IsoDateTime
}
