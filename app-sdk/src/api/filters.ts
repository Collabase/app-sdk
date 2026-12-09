// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `filters` area of `/api/v1`. */
export function createFiltersClient(call: ApiCall) {
    return {
        /** List the saved filters the key's owner may read */
        list: (query?: { tab?: QueryValue; q?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/filters`, { query }),
        /** Save a query as a filter */
        create: (body: { name: string; description?: string | null; entity: string; cqlText: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string>; groupBy?: string | null }) =>
            call<unknown>("POST", `/api/v1/filters`, { body }),
        /** Get a saved filter */
        get: (id: string) =>
            call<unknown>("GET", `/api/v1/filters/${encodeURIComponent(id)}`),
        /** Change a saved filter on the version that was read (a newer one answers 409) */
        update: (id: string, body: { baseUpdatedAt: string; name?: string; description?: string | null; entity?: string; cqlText?: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string>; groupBy?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/filters/${encodeURIComponent(id)}`, { body }),
        /** Delete a saved filter */
        remove: (id: string) =>
            call<unknown>("DELETE", `/api/v1/filters/${encodeURIComponent(id)}`),
        /** Star a filter for the key's owner (idempotent) */
        putFavorite: (id: string) =>
            call<unknown>("PUT", `/api/v1/filters/${encodeURIComponent(id)}/favorite`),
        /** Remove the star */
        removeFavorite: (id: string) =>
            call<unknown>("DELETE", `/api/v1/filters/${encodeURIComponent(id)}/favorite`),
        /** The results of a saved filter, a page at a time (also needs the scope of its kind) */
        listResults: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/filters/${encodeURIComponent(id)}/results`, { query }),
        /** Who a saved filter is shared with (owner only) */
        listShares: (id: string) =>
            call<unknown>("GET", `/api/v1/filters/${encodeURIComponent(id)}/shares`),
        /** Replace the list of who a saved filter is shared with (owner only) */
        putShares: (id: string, body: { shares: Array<{ kind: "USER" | "GROUP" | "SPACE" | "PROJECT" | "ALL"; targetId?: string; level: "VIEW" | "EDIT" }> }) =>
            call<unknown>("PUT", `/api/v1/filters/${encodeURIComponent(id)}/shares`, { body }),
        /** The key owner's subscription to a filter and those of the groups they manage */
        listSubscriptions: (id: string) =>
            call<unknown>("GET", `/api/v1/filters/${encodeURIComponent(id)}/subscriptions`),
        /** How many quick filters and subscriptions use a filter; its owner only */
        listUsage: (id: string) =>
            call<unknown>("GET", `/api/v1/filters/${encodeURIComponent(id)}/usage`),
    };
}
