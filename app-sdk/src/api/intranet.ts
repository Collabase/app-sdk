// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `intranet` area of `/api/v1`. */
export function createIntranetClient(call: ApiCall) {
    return {
        /** Birthdays today and in the rest of the month, as month and day */
        listBirthdays: () =>
            call<unknown>("GET", `/api/v1/intranet/birthdays`),
        /** Read the intranet name, look and news space; 404 without the Intranet app */
        listConfig: () =>
            call<unknown>("GET", `/api/v1/intranet/config`),
        /** Change intranet settings; an app token cannot change isPublic or spaceId */
        postConfig: (body: { name?: string; tagline?: string | null; logoUrl?: "" | string | null; coverUrl?: "" | string | null; spaceId?: string | null; isPublic?: boolean; primaryColor?: string | null; design?: "cards" | "hub" }) =>
            call<unknown>("POST", `/api/v1/intranet/config`, { body }),
        /** List the next intranet events, at most 100 */
        listEvents: (query?: { limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/intranet/events`, { query }),
        /** Create an intranet event */
        postEvents: (body: { title: string; description?: string | null; imageUrl?: "" | string | null; date: string; endDate?: string | null; location?: string | null; isAllDay?: boolean }) =>
            call<unknown>("POST", `/api/v1/intranet/events`, { body }),
        /** Change an intranet event */
        updateEvents: (eventId: string, body: { title?: string; description?: string | null; imageUrl?: "" | string | null; date?: string; endDate?: string | null; location?: string | null; isAllDay?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/intranet/events/${encodeURIComponent(eventId)}`, { body }),
        /** Remove an intranet event */
        removeEvents: (eventId: string) =>
            call<unknown>("DELETE", `/api/v1/intranet/events/${encodeURIComponent(eventId)}`),
        /** List the news posts the key owner may open, newest first */
        listNews: (query?: { cursor?: QueryValue; limit?: QueryValue; label?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/intranet/news`, { query }),
        /** List the quick links in order */
        listQuickLinks: () =>
            call<unknown>("GET", `/api/v1/intranet/quick-links`),
        /** Create a quick link */
        postQuickLinks: (body: { title: string; url: string; icon?: string | null; imageUrl?: "" | string | null; description?: string | null; order?: number; openInNew?: boolean }) =>
            call<unknown>("POST", `/api/v1/intranet/quick-links`, { body }),
        /** Change a quick link */
        updateQuickLinks: (linkId: string, body: { title?: string; url?: string; icon?: string | null; imageUrl?: "" | string | null; description?: string | null; order?: number; openInNew?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/intranet/quick-links/${encodeURIComponent(linkId)}`, { body }),
        /** Remove a quick link */
        removeQuickLinks: (linkId: string) =>
            call<unknown>("DELETE", `/api/v1/intranet/quick-links/${encodeURIComponent(linkId)}`),
        /** Put the quick links in the order of the ids */
        postQuickLinksReorder: (body: { ids: Array<string> }) =>
            call<unknown>("POST", `/api/v1/intranet/quick-links/reorder`, { body }),
    };
}
