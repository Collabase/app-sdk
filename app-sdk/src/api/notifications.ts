// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `notifications` area of `/api/v1`. */
export function createNotificationsClient(call: ApiCall) {
    return {
        /** List the key owner's notifications, newest first */
        list: (query?: { tab?: QueryValue; category?: QueryValue; spaceId?: QueryValue; ids?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/notifications`, { query }),
        /** The key owner's unread count (ETag, 304) */
        listCount: () =>
            call<unknown>("GET", `/api/v1/notifications/count`),
        /** Mark entries read or unread, archive or restore them */
        postState: (body: { action: "read" | "unread" | "archive" | "unarchive"; ids: Array<string> } | { action: "read" | "unread" | "archive" | "unarchive"; scope: { tab?: "all" | "unread" | "mentions" | "archive"; category?: string; spaceId?: string } }) =>
            call<unknown>("POST", `/api/v1/notifications/state`, { body }),
    };
}
