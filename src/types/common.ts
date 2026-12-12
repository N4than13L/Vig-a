/**
 * ISO 8601 timestamp in UTC, e.g. "2026-01-31T23:59:59.000Z".
 * Always UTC on the wire; convert to the display time zone at render time.
 */
export type IsoDateTime = string

/** ISO 8601 calendar date in UTC, e.g. "2026-01-31". */
export type IsoDate = string

/** IANA time zone identifier, e.g. "Europe/Madrid". */
export type TimeZone = string

/** ISO 4217 currency code. The demo only uses these two. */
export type Currency = 'EUR' | 'USD'

/** Stable identifier for demo entities, e.g. "evt_01J...". */
export type EntityId = string
