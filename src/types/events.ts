import type { EntityId, IsoDateTime } from './common'

/**
 * Event vocabulary of the demo product. Keep it closed so the UI never has to
 * guard against arbitrary strings.
 */
export type EventType =
  | 'page_view'
  | 'sign_up'
  | 'login'
  | 'project_created'
  | 'report_created'
  | 'invite_sent'
  | 'export_downloaded'
  | 'upgrade_clicked'
  | 'subscription_started'
  | 'subscription_canceled'

export type EventPropertyValue = string | number | boolean | null

/** Free-form, serialisable properties attached to a single event. */
export type EventProperties = Record<string, EventPropertyValue>

export type DeviceType = 'desktop' | 'mobile' | 'tablet'

export type EventContext = {
  device: DeviceType
  /** ISO 3166-1 alpha-2 country code, e.g. "ES". */
  countryCode: string
  /** Browser name, e.g. "Chrome". Fictional in the demo. */
  browser: string
  /** App path where the event happened, e.g. "/app/events". */
  path: string
  /** Traffic source, e.g. "organic", "referral" or "direct". */
  source: string
}

export type Event = {
  id: EntityId
  workspaceId: EntityId
  userId: EntityId
  sessionId: EntityId
  name: EventType
  timestamp: IsoDateTime
  properties: EventProperties
  context: EventContext
}

export type Session = {
  id: EntityId
  workspaceId: EntityId
  userId: EntityId
  startedAt: IsoDateTime
  endedAt: IsoDateTime
  durationSeconds: number
  entryPath: string
  exitPath: string
  device: DeviceType
  countryCode: string
  eventCount: number
}
