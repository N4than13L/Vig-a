import { createRandom, type Random } from "@/data/random";
import { PLANS } from "@/data/plans";
import { addDays, startOfUtcDay, toIsoDate, toIsoDateTime } from "@/lib/date";
import type {
  Cohort,
  DeviceType,
  Event,
  EventContext,
  EventProperties,
  EventType,
  Funnel,
  Plan,
  Segment,
  Session,
  Subscription,
  User,
  UserStatus,
  Workspace,
  WorkspaceRole,
} from "@/types";

/** Fixed seed: the same `now` always produces the same dataset. */
export const DEMO_SEED = 20_260_101;

const DAYS_OF_HISTORY = 90;
const USER_COUNT = 48;
const WORKSPACE_ID = "ws_demo";
const WORKSPACE_TIME_ZONE = "Europe/Madrid";

const FIRST_NAMES = [
  "Avery",
  "Blair",
  "Casey",
  "Devon",
  "Ellis",
  "Frankie",
  "Gray",
  "Harper",
  "Indigo",
  "Jules",
  "Kai",
  "Lane",
  "Marlow",
  "Noor",
  "Oakley",
  "Parker",
  "Quinn",
  "Reese",
  "Sage",
  "Tatum",
  "Uma",
  "Vale",
  "Wren",
  "Yael",
  "Zia",
  "Arden",
  "Briar",
  "Cove",
  "Dune",
  "Ember",
  "Fable",
  "Glen",
  "Haven",
  "Iris",
  "Juniper",
  "Kestrel",
  "Lumen",
  "Mica",
  "Nyx",
  "Orion",
] as const;

const LAST_NAMES = [
  "Arden",
  "Bellamy",
  "Cavanaugh",
  "Deluca",
  "Ellison",
  "Fairbanks",
  "Gale",
  "Hollis",
  "Ibarra",
  "Jansen",
  "Keating",
  "Larkin",
  "Moreau",
  "Nakamura",
  "Okafor",
  "Pryce",
  "Quintero",
  "Rasmussen",
  "Sorensen",
  "Tanaka",
  "Ubeda",
  "Vasquez",
  "Whitfield",
  "Yarrow",
  "Zeller",
] as const;

const APP_PATHS = [
  "/",
  "/features",
  "/pricing",
  "/faq",
  "/app",
  "/app/events",
  "/app/funnels",
  "/app/retention",
  "/app/segments",
  "/app/settings",
] as const;

const SOURCES = [
  "organic",
  "referral",
  "direct",
  "newsletter",
  "social",
] as const;
const BROWSERS = ["Chrome", "Firefox", "Safari", "Edge"] as const;
const AUTH_METHODS = ["email", "sso"] as const;
const REPORT_TYPES = ["timeseries", "funnel", "retention"] as const;
const EXPORT_FORMATS = ["csv", "pdf"] as const;
const UPGRADE_PLANS = ["starter", "growth"] as const;
const CANCEL_REASONS = ["too_expensive", "missing_features", "other"] as const;

/** Fictional countries, weighted so the demo feels like a real customer base. */
const COUNTRIES: readonly { value: string; weight: number }[] = [
  { value: "ES", weight: 30 },
  { value: "MX", weight: 13 },
  { value: "CO", weight: 10 },
  { value: "AR", weight: 8 },
  { value: "CL", weight: 5 },
  { value: "US", weight: 18 },
  { value: "PT", weight: 7 },
  { value: "FR", weight: 5 },
  { value: "DE", weight: 4 },
];

const DEVICES: readonly { value: DeviceType; weight: number }[] = [
  { value: "desktop", weight: 62 },
  { value: "mobile", weight: 30 },
  { value: "tablet", weight: 8 },
];

/** Relative frequency of the events fired inside a session. */
const EVENT_WEIGHTS: readonly { value: EventType; weight: number }[] = [
  { value: "page_view", weight: 52 },
  { value: "login", weight: 12 },
  { value: "report_created", weight: 9 },
  { value: "project_created", weight: 5 },
  { value: "invite_sent", weight: 6 },
  { value: "export_downloaded", weight: 6 },
  { value: "upgrade_clicked", weight: 5 },
  { value: "subscription_started", weight: 3 },
  { value: "subscription_canceled", weight: 1 },
  { value: "sign_up", weight: 1 },
];

export type DemoDataset = {
  workspace: Workspace;
  currentUser: User;
  users: User[];
  plans: readonly Plan[];
  subscription: Subscription;
  sessions: Session[];
  events: Event[];
  segments: Segment[];
  funnels: Funnel[];
  cohorts: Cohort[];
};

export type CreateDemoDatasetOptions = {
  /** Anchor day. Defaults to today; pass a fixed date in tests. */
  now?: Date;
};

/**
 * Builds the whole fictional dataset from one seed.
 * Nothing here is real data: names, emails and companies are invented and the
 * only email domain used is example.com.
 */
export function createDemoDataset(
  options: CreateDemoDatasetOptions = {},
): DemoDataset {
  const random = createRandom(DEMO_SEED);
  const endDay = startOfUtcDay(options.now ?? new Date());
  const startDay = addDays(endDay, -(DAYS_OF_HISTORY - 1));

  const workspace: Workspace = {
    id: WORKSPACE_ID,
    name: "Vigía demo workspace",
    slug: "demo-workspace",
    createdAt: toIsoDateTime(addDays(startDay, -45)),
    timeZone: WORKSPACE_TIME_ZONE,
    seats: 5,
  };

  const { users, countryByUserId } = createUsers(random, endDay);
  const { sessions, events } = createActivity(
    random,
    users,
    countryByUserId,
    startDay,
  );

  return {
    workspace,
    currentUser: users[0] as User,
    users,
    plans: PLANS,
    subscription: createSubscription(workspace, endDay),
    sessions,
    events,
    segments: createSegments(users, endDay),
    funnels: createFunnels(endDay),
    cohorts: createCohorts(users, endDay),
  };
}

function createUsers(
  random: Random,
  endDay: Date,
): { users: User[]; countryByUserId: Map<string, string> } {
  const drafts = Array.from({ length: USER_COUNT }, (_, index) => {
    const firstName = random.pick(FIRST_NAMES);
    const lastName = random.pick(LAST_NAMES);
    const role: WorkspaceRole =
      index === 0
        ? "owner"
        : index < 3
          ? "admin"
          : index % 7 === 3
            ? "viewer"
            : "member";
    const status: UserStatus =
      index === USER_COUNT - 1
        ? "invited"
        : index === USER_COUNT - 2
          ? "disabled"
          : "active";
    const createdAt = addDays(endDay, -random.int(0, DAYS_OF_HISTORY - 1));

    return {
      firstName,
      lastName,
      role,
      status,
      createdAt,
      countryCode: random.weighted(COUNTRIES),
      lastActiveAt:
        status === "active" ? addDays(endDay, -random.int(0, 14)) : null,
    };
  });

  drafts.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  const usedEmails = new Set<string>();
  const countryByUserId = new Map<string, string>();

  const users: User[] = drafts.map((draft, index) => {
    const id = `usr_${String(index + 1).padStart(3, "0")}`;
    const handle = `${draft.firstName}.${draft.lastName}`
      .toLowerCase()
      .replace(/[^a-z.]/g, "");

    let email = `${handle}@example.com`;
    let suffix = 2;
    while (usedEmails.has(email)) {
      email = `${handle}${suffix}@example.com`;
      suffix += 1;
    }
    usedEmails.add(email);
    countryByUserId.set(id, draft.countryCode);

    return {
      id,
      workspaceId: WORKSPACE_ID,
      name: `${draft.firstName} ${draft.lastName}`,
      email,
      role: draft.role,
      status: draft.status,
      createdAt: toIsoDateTime(draft.createdAt),
      lastActiveAt: draft.lastActiveAt
        ? toIsoDateTime(draft.lastActiveAt)
        : null,
    };
  });

  return { users, countryByUserId };
}

function createActivity(
  random: Random,
  users: User[],
  countryByUserId: Map<string, string>,
  startDay: Date,
): { sessions: Session[]; events: Event[] } {
  const sessions: Session[] = [];
  const events: Event[] = [];
  let eventSequence = 0;

  for (const user of users) {
    if (user.status !== "active") continue;

    const countryCode = countryByUserId.get(user.id) ?? "ES";
    const signupDay = startOfUtcDay(new Date(user.createdAt));
    const engagement = random.float(0.12, 0.55);

    for (let dayOffset = 0; dayOffset < DAYS_OF_HISTORY; dayOffset += 1) {
      const day = addDays(startDay, dayOffset);
      if (day.getTime() < signupDay.getTime()) continue;

      const weekday = day.getUTCDay();
      const weekdayFactor = weekday === 0 || weekday === 6 ? 0.55 : 1;
      if (!random.bool(engagement * weekdayFactor)) continue;

      const sessionCount = random.bool(0.22) ? 2 : 1;

      for (
        let sessionIndex = 0;
        sessionIndex < sessionCount;
        sessionIndex += 1
      ) {
        const id = `ses_${user.id}_${dayOffset}_${sessionIndex}`;
        const device = random.weighted(DEVICES);
        const browser = random.pick(BROWSERS);
        const source = random.pick(SOURCES);
        const eventCount = random.int(2, 8);
        const startedAt = new Date(
          day.getTime() +
            random.int(7, 21) * 3_600_000 +
            random.int(0, 59) * 60_000,
        );

        const sessionEvents: Event[] = [];
        let cursor = startedAt;
        let entryPath = random.pick(APP_PATHS);
        let exitPath = entryPath;

        for (let eventIndex = 0; eventIndex < eventCount; eventIndex += 1) {
          const name: EventType =
            eventIndex === 0 ? "page_view" : random.weighted(EVENT_WEIGHTS);
          const path = random.pick(APP_PATHS);

          cursor = new Date(cursor.getTime() + random.int(20, 420) * 1_000);
          eventSequence += 1;

          const context: EventContext = {
            device,
            countryCode,
            browser,
            path,
            source,
          };

          sessionEvents.push({
            id: `evt_${String(eventSequence).padStart(5, "0")}`,
            workspaceId: WORKSPACE_ID,
            userId: user.id,
            sessionId: id,
            name,
            timestamp: toIsoDateTime(cursor),
            properties: createEventProperties(random, name, path),
            context,
          });

          if (eventIndex === 0) entryPath = path;
          exitPath = path;
        }

        const endedAt = new Date(
          cursor.getTime() + random.int(10, 180) * 1_000,
        );

        sessions.push({
          id,
          workspaceId: WORKSPACE_ID,
          userId: user.id,
          startedAt: toIsoDateTime(startedAt),
          endedAt: toIsoDateTime(endedAt),
          durationSeconds: Math.round(
            (endedAt.getTime() - startedAt.getTime()) / 1_000,
          ),
          entryPath,
          exitPath,
          device,
          countryCode,
          eventCount: sessionEvents.length,
        });

        events.push(...sessionEvents);
      }
    }
  }

  events.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  sessions.sort((a, b) => a.startedAt.localeCompare(b.startedAt));

  return { sessions, events };
}

function createEventProperties(
  random: Random,
  name: EventType,
  path: string,
): EventProperties {
  switch (name) {
    case "page_view":
      return { page: path };
    case "sign_up":
    case "login":
      return { method: random.pick(AUTH_METHODS) };
    case "project_created":
      return { project_type: random.pick(["web", "mobile", "api"] as const) };
    case "report_created":
      return { report_type: random.pick(REPORT_TYPES) };
    case "invite_sent":
      return { channel: random.pick(["email", "link"] as const) };
    case "export_downloaded":
      return {
        format: random.pick(EXPORT_FORMATS),
        rows: random.int(10, 5_000),
      };
    case "upgrade_clicked":
      return { plan: random.pick(UPGRADE_PLANS) };
    case "subscription_started":
      return {
        plan: random.pick(UPGRADE_PLANS),
        interval: random.pick(["month", "year"] as const),
      };
    case "subscription_canceled":
      return { reason: random.pick(CANCEL_REASONS) };
    default:
      return {};
  }
}

function createSubscription(workspace: Workspace, endDay: Date): Subscription {
  return {
    id: "sub_demo",
    workspaceId: workspace.id,
    planId: "growth",
    status: "active",
    interval: "month",
    seats: 5,
    amountMinor: 49_500,
    currency: "EUR",
    currentPeriodStart: toIsoDateTime(addDays(endDay, -16)),
    currentPeriodEnd: toIsoDateTime(addDays(endDay, 14)),
    cancelAtPeriodEnd: false,
    trialEndsAt: null,
  };
}

function createSegments(users: User[], endDay: Date): Segment[] {
  return [
    {
      id: "seg_owners",
      workspaceId: WORKSPACE_ID,
      name: "Owners and admins",
      description: "People who can change workspace settings.",
      kind: "dynamic",
      match: "any",
      conditions: [
        { field: "role", operator: "equals", value: "owner" },
        { field: "role", operator: "equals", value: "admin" },
      ],
      userCount: users.filter(
        (user) => user.role === "owner" || user.role === "admin",
      ).length,
      createdAt: toIsoDateTime(addDays(endDay, -60)),
      updatedAt: toIsoDateTime(addDays(endDay, -2)),
    },
    {
      id: "seg_viewers",
      workspaceId: WORKSPACE_ID,
      name: "Read-only viewers",
      description: "Members with view-only access.",
      kind: "dynamic",
      match: "all",
      conditions: [{ field: "role", operator: "equals", value: "viewer" }],
      userCount: users.filter((user) => user.role === "viewer").length,
      createdAt: toIsoDateTime(addDays(endDay, -48)),
      updatedAt: toIsoDateTime(addDays(endDay, -5)),
    },
    {
      id: "seg_invited",
      workspaceId: WORKSPACE_ID,
      name: "Pending invitations",
      description:
        "People invited to the workspace who have not signed up yet.",
      kind: "static",
      match: "all",
      conditions: [{ field: "status", operator: "equals", value: "invited" }],
      userCount: users.filter((user) => user.status === "invited").length,
      createdAt: toIsoDateTime(addDays(endDay, -30)),
      updatedAt: toIsoDateTime(addDays(endDay, -1)),
    },
  ];
}

function createFunnels(endDay: Date): Funnel[] {
  const createdAt = toIsoDateTime(addDays(endDay, -80));
  const updatedAt = toIsoDateTime(addDays(endDay, -3));

  return [
    {
      id: "fnl_signup",
      workspaceId: WORKSPACE_ID,
      name: "Sign-up to first project",
      description: "How many new users create their first project.",
      steps: [
        { id: "stp_signup", label: "Sign up", eventName: "sign_up" },
        {
          id: "stp_project",
          label: "Create first project",
          eventName: "project_created",
        },
      ],
      conversionWindowDays: 7,
      createdAt,
      updatedAt,
    },
    {
      id: "fnl_explore_upgrade",
      workspaceId: WORKSPACE_ID,
      name: "Explore to upgrade",
      description: "App visits followed by an upgrade click.",
      steps: [
        { id: "stp_visit", label: "Open the app", eventName: "page_view" },
        {
          id: "stp_upgrade",
          label: "Click upgrade",
          eventName: "upgrade_clicked",
        },
      ],
      conversionWindowDays: 14,
      createdAt,
      updatedAt,
    },
    {
      id: "fnl_invite",
      workspaceId: WORKSPACE_ID,
      name: "Invite a teammate",
      description: "Projects that end up inviting another person.",
      steps: [
        {
          id: "stp_project_2",
          label: "Create a project",
          eventName: "project_created",
        },
        { id: "stp_invite", label: "Send an invite", eventName: "invite_sent" },
      ],
      conversionWindowDays: 30,
      createdAt,
      updatedAt,
    },
  ];
}

function createCohorts(users: User[], endDay: Date): Cohort[] {
  const cohorts: Cohort[] = [];

  for (let index = 0; index < 8; index += 1) {
    const weekStart = addDays(endDay, -(7 * (8 - index)));
    const weekEnd = addDays(weekStart, 6);
    const size = users.filter((user) => {
      const createdAt = startOfUtcDay(new Date(user.createdAt)).getTime();
      return createdAt >= weekStart.getTime() && createdAt <= weekEnd.getTime();
    }).length;

    cohorts.push({
      id: `coh_${toIsoDate(weekStart)}`,
      workspaceId: WORKSPACE_ID,
      name: `Week of ${toIsoDate(weekStart)}`,
      granularity: "week",
      startedAt: toIsoDate(weekStart),
      endedAt: toIsoDate(weekEnd),
      size,
      createdAt: toIsoDateTime(weekEnd),
    });
  }

  return cohorts;
}
