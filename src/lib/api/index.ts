import { createDemoDataset, type DemoDataset } from "@/data/demo-dataset";
import { ApiError, request } from "./client";
import type {
  Cohort,
  Event,
  EventQuery,
  Funnel,
  IsoDate,
  PaginatedResult,
  Plan,
  Segment,
  Session,
  SessionQuery,
  Subscription,
  User,
  UserQuery,
  Workspace,
} from "@/types";

const DEFAULT_PAGE_SIZE = 25;

let dataset: DemoDataset | null = null;

/** The demo dataset is generated once per session and shared by all requests. */
function loadDataset(): DemoDataset {
  dataset ??= createDemoDataset();
  return dataset;
}

function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number,
): PaginatedResult<T> {
  if (!Number.isInteger(page) || page < 1) {
    throw new ApiError("invalid_request", "page must be a positive integer.");
  }
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw new ApiError(
      "invalid_request",
      "pageSize must be an integer between 1 and 100.",
    );
  }

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    total,
    totalPages,
  };
}

function isWithinDate(
  timestamp: string,
  from?: IsoDate,
  to?: IsoDate,
): boolean {
  const day = timestamp.slice(0, 10);
  if (from && day < from) return false;
  if (to && day > to) return false;
  return true;
}

export async function getWorkspace(): Promise<Workspace> {
  return request(() => loadDataset().workspace);
}

export async function getCurrentUser(): Promise<User> {
  return request(() => loadDataset().currentUser);
}

export async function getPlans(): Promise<readonly Plan[]> {
  return request(() => loadDataset().plans);
}

export async function getSubscription(): Promise<Subscription> {
  return request(() => loadDataset().subscription);
}

export async function getSegments(): Promise<Segment[]> {
  return request(() => loadDataset().segments);
}

export async function getFunnels(): Promise<Funnel[]> {
  return request(() => loadDataset().funnels);
}

export async function getCohorts(): Promise<Cohort[]> {
  return request(() => loadDataset().cohorts);
}

export async function getUsers(
  query: UserQuery = {},
): Promise<PaginatedResult<User>> {
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE, search } = query;
  const normalizedSearch = search?.trim().toLowerCase() ?? "";

  return request(() => {
    const users = [...loadDataset().users].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
    const filtered = normalizedSearch
      ? users.filter(
          (user) =>
            user.name.toLowerCase().includes(normalizedSearch) ||
            user.email.toLowerCase().includes(normalizedSearch),
        )
      : users;

    return paginate(filtered, page, pageSize);
  });
}

export async function getUserById(id: string): Promise<User> {
  return request(() => {
    const user = loadDataset().users.find((candidate) => candidate.id === id);
    if (!user) {
      throw new ApiError("not_found", `No user with id "${id}".`);
    }
    return user;
  });
}

/**
 * Returns events newest first. Filters are applied before pagination, so
 * `total` always describes the filtered set, not the whole dataset.
 */
export async function getEvents(
  query: EventQuery = {},
): Promise<PaginatedResult<Event>> {
  const {
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE,
    search,
    types,
    from,
    to,
  } = query;
  const normalizedSearch = search?.trim().toLowerCase() ?? "";

  return request(() => {
    const filtered = loadDataset().events.filter((event) => {
      if (types && types.length > 0 && !types.includes(event.name))
        return false;
      if (!isWithinDate(event.timestamp, from, to)) return false;
      if (!normalizedSearch) return true;

      return (
        event.name.includes(normalizedSearch) ||
        event.context.path.toLowerCase().includes(normalizedSearch) ||
        event.sessionId.toLowerCase().includes(normalizedSearch)
      );
    });

    return paginate([...filtered].reverse(), page, pageSize);
  });
}

/** Returns sessions newest first, using the same filter semantics as events. */
export async function getSessions(
  query: SessionQuery = {},
): Promise<PaginatedResult<Session>> {
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE, search, from, to } = query;
  const normalizedSearch = search?.trim().toLowerCase() ?? "";

  return request(() => {
    const filtered = [...loadDataset().sessions]
      .sort((a, b) => b.startedAt.localeCompare(a.startedAt))
      .filter((session) => {
        if (!isWithinDate(session.startedAt, from, to)) return false;
        if (!normalizedSearch) return true;

        return (
          session.entryPath.toLowerCase().includes(normalizedSearch) ||
          session.exitPath.toLowerCase().includes(normalizedSearch) ||
          session.userId.toLowerCase().includes(normalizedSearch)
        );
      });

    return paginate(filtered, page, pageSize);
  });
}
