import type { ApiMethod, ApiPath, HostServerContext } from "./server-context";

async function unused(): Promise<never> {
    throw new Error("not used in this test");
}

/** A host context whose `api.request` always answers `{ data: { id: "t1" } }` and whose other services fail when touched. */
export function hostContextForTests(overrides: Partial<HostServerContext> = {}): HostServerContext {
    return {
        userId: "u1",
        locale: "en",
        api: {
            request: async <T>(_method: ApiMethod, _path: ApiPath) => ({ status: 200, body: { data: { id: "t1" } as T } }),
        },
        platform: new Proxy({} as HostServerContext["platform"], { get: unused }),
        search: new Proxy({} as HostServerContext["search"], { get: unused }),
        ai: new Proxy({} as HostServerContext["ai"], { get: unused }),
        fetch: unused,
        ...overrides,
    };
}

/** The `id` of an answer the typed clients return as `unknown`. */
export function idOf(value: unknown): string {
    return typeof value === "object" && value !== null && "id" in value ? String(value.id) : "";
}
