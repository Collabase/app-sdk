/** A kind of object a search can return; each needs its own scope besides `search:read`. */
export type SearchKind =
    | "task"
    | "page"
    | "project"
    | "portfolio"
    | "registryObject"
    | "registryType"
    | "testCase"
    | "testCycle"
    | "rtmCase";

/** The scope a kind needs, besides `search:read`. The host and the SDK both read this one table. */
export const SEARCH_KIND_SCOPES = {
    task: "tasks:read",
    page: "docs:read",
    project: "projects:read",
    portfolio: "projects:read",
    registryObject: "registry:read",
    registryType: "registry:read",
    testCase: "tests:read",
    testCycle: "tests:read",
    rtmCase: "tests:read",
} as const satisfies Record<SearchKind, string>;
