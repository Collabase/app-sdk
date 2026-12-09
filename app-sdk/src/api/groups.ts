// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `groups` area of `/api/v1`. */
export function createGroupsClient(call: ApiCall) {
    return {
        /** List the groups of the instance (system administrators only) */
        list: (query?: { cursor?: QueryValue; limit?: QueryValue; q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/groups`, { query }),
    };
}
