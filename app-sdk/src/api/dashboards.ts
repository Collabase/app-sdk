// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `dashboards` area of `/api/v1`. */
export function createDashboardsClient(call: ApiCall) {
    return {
        /** Open work assigned to the key owner in projects they reach (also needs activity:read) */
        listDashboardAssignedTasks: (query?: { page?: QueryValue; pageSize?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/dashboard/assigned-tasks`, { query }),
        /** Counts of the key owner's open, overdue and due-this-week work (also needs activity:read) */
        listDashboardTaskStats: () =>
            call<unknown>("GET", `/api/v1/dashboard/task-stats`),
        /** List the dashboards the key owner may read */
        list: (query?: { tab?: QueryValue; q?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/dashboards`, { query }),
        /** Create a private dashboard (not idempotent) */
        create: (body: { name: string; description?: string }) =>
            call<unknown>("POST", `/api/v1/dashboards`, { body }),
        /** Get a dashboard with its layout and gadgets */
        get: (id: string) =>
            call<unknown>("GET", `/api/v1/dashboards/${encodeURIComponent(id)}`),
        /** Change name, description, layout or refresh against the version read */
        update: (id: string, body: { name?: string; description?: string | null; layout?: { version: 1; sections: Array<unknown> }; refreshMinutes?: number | null; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/dashboards/${encodeURIComponent(id)}`, { body }),
        /** Delete a dashboard; its owner only */
        remove: (id: string) =>
            call<unknown>("DELETE", `/api/v1/dashboards/${encodeURIComponent(id)}`),
        /** The data of up to thirty gadgets in one call; reads only, and needs the area of every gadget */
        postData: (id: string, body: { gadgetIds: Array<string>; refresh?: boolean; pages?: { [key: string]: number }; controller?: { values: { [key: string]: Array<string> }; periods: { [key: string]: { from?: { kind: "day"; iso: string } | { kind: "offset"; days: number }; to?: { kind: "day"; iso: string } | { kind: "offset"; days: number } } }; granularity: "day" | "week" | "month" | "quarter" | "year" | null } }) =>
            call<unknown>("POST", `/api/v1/dashboards/${encodeURIComponent(id)}/data`, { body }),
        /** Copy a dashboard into a private one with its gadgets, without shares or comments */
        postDuplicate: (id: string, body: { name?: string }) =>
            call<unknown>("POST", `/api/v1/dashboards/${encodeURIComponent(id)}/duplicate`, { body }),
        /** Star the dashboard for the key owner (idempotent) */
        putFavorite: (id: string) =>
            call<unknown>("PUT", `/api/v1/dashboards/${encodeURIComponent(id)}/favorite`),
        /** Remove the star */
        removeFavorite: (id: string) =>
            call<unknown>("DELETE", `/api/v1/dashboards/${encodeURIComponent(id)}/favorite`),
        /** Add a gadget from a preset or of its own and place it in the layout */
        postGadgets: (id: string, body: { presetKey?: string; type?: string; config?: unknown; title?: string | null; emoji?: string; placement?: unknown; baseUpdatedAt: string }) =>
            call<unknown>("POST", `/api/v1/dashboards/${encodeURIComponent(id)}/gadgets`, { body }),
        /** Change title, emoji, colour, configuration or fold state against the version read */
        updateGadgets: (id: string, gadgetId: string, body: { type?: string; title?: string | null; emoji?: string; color?: string | null; config?: unknown; controllerLink?: unknown; collapsedByDefault?: boolean; resetToPreset?: true; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/dashboards/${encodeURIComponent(id)}/gadgets/${encodeURIComponent(gadgetId)}`, { body }),
        /** Remove a gadget from the dashboard */
        removeGadgets: (id: string, gadgetId: string) =>
            call<unknown>("DELETE", `/api/v1/dashboards/${encodeURIComponent(id)}/gadgets/${encodeURIComponent(gadgetId)}`),
        /** The data of one gadget; also needs the area of what it shows (tasks:read for work items) */
        listGadgetsData: (id: string, gadgetId: string) =>
            call<unknown>("GET", `/api/v1/dashboards/${encodeURIComponent(id)}/gadgets/${encodeURIComponent(gadgetId)}/data`),
        /** Copy a gadget right below itself, against the version read */
        postGadgetsDuplicate: (id: string, gadgetId: string, body: { baseUpdatedAt: string }) =>
            call<unknown>("POST", `/api/v1/dashboards/${encodeURIComponent(id)}/gadgets/${encodeURIComponent(gadgetId)}/duplicate`, { body }),
        /** What a gadget would show with an unsaved configuration; nothing is written */
        postGadgetsPreview: (id: string, gadgetId: string, body: { type?: string; config: unknown; page?: number }) =>
            call<unknown>("POST", `/api/v1/dashboards/${encodeURIComponent(id)}/gadgets/${encodeURIComponent(gadgetId)}/preview`, { body }),
        /** Who the dashboard is shared with; its owner and its editors */
        listShares: (id: string) =>
            call<unknown>("GET", `/api/v1/dashboards/${encodeURIComponent(id)}/shares`),
        /** Replace who the dashboard is shared with; its owner only */
        putShares: (id: string, body: { shares: Array<{ kind: "USER" | "GROUP" | "SPACE" | "PROJECT" | "ALL"; targetId?: string; level: "VIEW" | "EDIT" }> }) =>
            call<unknown>("PUT", `/api/v1/dashboards/${encodeURIComponent(id)}/shares`, { body }),
        /** The values one facet of a controller offers, at most fifty; also needs the area of what it filters */
        listControllerValues: (query?: { dashboardId?: QueryValue; facet?: QueryValue; q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/dashboards/controller-values`, { query }),
        /** One page of comment threads on a gadget, newest first, continued by a cursor */
        listGadgetsComments: (gadgetId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/dashboards/gadgets/${encodeURIComponent(gadgetId)}/comments`, { query }),
        /** Comment on a gadget or reply to a comment (not idempotent) */
        postGadgetsComments: (gadgetId: string, body: { content: string | number | boolean | Array<unknown> | { [key: string]: unknown }; parentId?: string }) =>
            call<unknown>("POST", `/api/v1/dashboards/gadgets/${encodeURIComponent(gadgetId)}/comments`, { body }),
        /** Edit a comment; its author only */
        updateGadgetsComments: (gadgetId: string, commentId: string, body: { content: string | number | boolean | Array<unknown> | { [key: string]: unknown } }) =>
            call<unknown>("PATCH", `/api/v1/dashboards/gadgets/${encodeURIComponent(gadgetId)}/comments/${encodeURIComponent(commentId)}`, { body }),
        /** Delete a comment; its author or whoever may edit the dashboard */
        removeGadgetsComments: (gadgetId: string, commentId: string) =>
            call<unknown>("DELETE", `/api/v1/dashboards/gadgets/${encodeURIComponent(gadgetId)}/comments/${encodeURIComponent(commentId)}`),
        /** Fold or unfold one gadget for the key owner only */
        putGadgetsPreference: (gadgetId: string, body: { collapsed: boolean }) =>
            call<unknown>("PUT", `/api/v1/dashboards/gadgets/${encodeURIComponent(gadgetId)}/preference`, { body }),
        /** The home the key owner sees, their own or the default; a guest has none */
        listHome: () =>
            call<unknown>("GET", `/api/v1/dashboards/home`),
        /** Make the key owner's own home from the default (idempotent) */
        postHome: () =>
            call<unknown>("POST", `/api/v1/dashboards/home`),
    };
}
