import type { EntityId, IsoDate, IsoDateTime, TimeZone } from './common'

export type PeriodGranularity = 'day' | 'week' | 'month'

export type DateRangePreset = 'last_7_days' | 'last_30_days' | 'last_90_days' | 'custom'

/**
 * Inclusive date range. Dates are calendar days in the workspace time zone,
 * while the underlying events stay in UTC.
 */
export type DateRange = {
  preset: DateRangePreset
  from: IsoDate
  to: IsoDate
  timeZone: TimeZone
}

export type TimeSeriesPoint = {
  /** Bucket start date, inclusive. */
  date: IsoDate
  value: number
}

export type TimeSeries = {
  granularity: PeriodGranularity
  points: TimeSeriesPoint[]
}

/** Keys of the headline metrics shown on the overview page. */
export type MetricKey =
  | 'active_users'
  | 'sessions'
  | 'conversion_rate'
  | 'retention_rate'
  | 'average_session_duration'

export type MetricFormat = 'number' | 'percent' | 'duration'

/**
 * Headline metric with its comparison against the previous period.
 * `changeRate` is a ratio: 0.12 means +12%. `null` when there is no base value.
 */
export type Metric = {
  key: MetricKey
  label: string
  value: number
  previousValue: number | null
  changeRate: number | null
  format: MetricFormat
}

export type CohortGranularity = 'week' | 'month'

export type Cohort = {
  id: EntityId
  workspaceId: EntityId
  name: string
  granularity: CohortGranularity
  /** First day of the cohort, inclusive. */
  startedAt: IsoDate
  /** Last day of the cohort, inclusive. */
  endedAt: IsoDate
  /** Users who joined the cohort in that window. */
  size: number
  createdAt: IsoDateTime
}

/** A single cell of the retention grid: users from a cohort active in period N. */
export type CohortRetentionPoint = {
  /** 0 is the enrolment period, 1 is the next one, and so on. */
  period: number
  retainedUsers: number
  /** retainedUsers / cohort size, between 0 and 1. */
  rate: number
}
