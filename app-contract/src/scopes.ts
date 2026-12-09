/**
 * The areas of the API an app may ask for, with the levels it may hold. Never `admin`. Copied from the
 * core scopes; a test in the host keeps both lists equal.
 */
export const APP_SCOPE_ALLOWLIST = {
    spaces: ["read"],
    projects: ["read", "write"],
    tasks: ["read", "write"],
    comments: ["read", "write"],
    attachments: ["read", "write"],
    time: ["read", "write"],
    finance: ["read", "write"],
    sprints: ["read", "write"],
    boards: ["read", "write"],
    docs: ["read", "write"],
    tests: ["read", "write"],
    blog: ["read", "write"],
    registry: ["read", "write"],
    intranet: ["read", "write"],
    automation: ["read", "write"],
    meetings: ["read", "write"],
    filters: ["read", "write"],
    dashboards: ["read", "write"],
    notifications: ["read", "write"],
    crm: ["read", "write"],
    reports: ["read"],
    search: ["read"],
    groups: ["read"],
    capture: ["read"],
    roadmaps: ["read", "write"],
    portfolios: ["read", "write"],
    capacity: ["read", "write"],
    service: ["read", "write"],
    activity: ["read"],
} as const;

/** Areas an app never gets, whatever its manifest asks for. */
export const APP_SCOPE_EXCLUDED_AREAS = ["users", "guests", "audit", "apps", "me", "appgroups", "appclients"] as const;

export const APP_CAPABILITIES = ["notify", "notify:urgent", "audit", "ai", "search"] as const;

export type AppScopeArea = keyof typeof APP_SCOPE_ALLOWLIST;
export type AppCapability = (typeof APP_CAPABILITIES)[number];

export function isAppScopeArea(value: string): value is AppScopeArea {
    return Object.hasOwn(APP_SCOPE_ALLOWLIST, value);
}

function levelsOf(area: AppScopeArea): readonly string[] {
    return APP_SCOPE_ALLOWLIST[area];
}

/** Whether the allowlist grants `level` in `area`. */
export function allowsLevel(area: string, level: "read" | "write"): boolean {
    return isAppScopeArea(area) && levelsOf(area).includes(level);
}
