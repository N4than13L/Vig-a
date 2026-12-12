import type { EntityId, IsoDateTime } from './common'
import type { EventPropertyValue } from './events'

export type SegmentMatch = 'all' | 'any'

export type SegmentOperator =
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'greater_than'
  | 'less_than'
  | 'is_set'
  | 'is_not_set'

export type SegmentCondition = {
  /** Property name on the user or event, e.g. "country" or "plan". */
  field: string
  operator: SegmentOperator
  /** Ignored by the "is_set" and "is_not_set" operators. */
  value: EventPropertyValue
}

export type SegmentKind = 'dynamic' | 'static'

export type Segment = {
  id: EntityId
  workspaceId: EntityId
  name: string
  description: string
  kind: SegmentKind
  match: SegmentMatch
  conditions: SegmentCondition[]
  /** Users matching the segment when it was last computed. */
  userCount: number
  createdAt: IsoDateTime
  updatedAt: IsoDateTime
}
