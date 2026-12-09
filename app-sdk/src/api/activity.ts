// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall } from "./call";

/** The `activity` area of `/api/v1`. */
export function createActivityClient(call: ApiCall) {
    return {
        /** The last pages the key owner opened and may still open */
        listRecent: () =>
            call<unknown>("GET", `/api/v1/activity/recent`),
        /** The newest pages of teammates the key owner may open */
        listTeam: () =>
            call<unknown>("GET", `/api/v1/activity/team`),
        /** Mark a page as opened by the key owner; 404 for a page they may not open */
        postTrack: (body: { pageId: string }) =>
            call<unknown>("POST", `/api/v1/activity/track`, { body }),
    };
}
