import type { IsoDate } from "./common";
import type { EventType } from "./events";
import type { DateRange } from "./analytics";

export type ApiErrorCode = "invalid_request" | "not_found" | "simulated";

export type PaginatedResult<T> = {
  items: T[];
  /** 1-based page number of the returned slice. */
  page: number;
  pageSize: number;
  total: number;
  /** At least 1, even for empty result sets. */
  totalPages: number;
};

export type PaginationQuery = {
  page?: number;
  /** Between 1 and 100. */
  pageSize?: number;
};

export type EventQuery = PaginationQuery & {
  /** Matches event name, path or session id (case insensitive). */
  search?: string;
  types?: readonly EventType[];
  /** Inclusive calendar date in UTC. */
  from?: IsoDate;
  /** Inclusive calendar date in UTC. */
  to?: IsoDate;
};

export type SessionQuery = PaginationQuery & {
  /** Matches entry path, exit path or user id (case insensitive). */
  search?: string;
  from?: IsoDate;
  to?: IsoDate;
};

export type UserQuery = PaginationQuery & {
  /** Matches name or email (case insensitive). */
  search?: string;
};

export type OverviewReport = {
  range: DateRange;
  metrics: import("./analytics").Metric[];
  activeUsersSeries: import("./analytics").TimeSeriesPoint[];
  eventsSeries: import("./analytics").TimeSeriesPoint[];
};
