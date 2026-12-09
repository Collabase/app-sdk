// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `reports` area of `/api/v1`. */
export function createReportsClient(call: ApiCall) {
    return {
        /** Time report of a range (also needs time:read); at most 500 entries, the summary covers the range */
        listTimeEntriesReport: (query?: { from?: QueryValue; to?: QueryValue; projectId?: QueryValue; teamId?: QueryValue; spaceId?: QueryValue; billableOnly?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/time-entries/report`, { query }),
        /** List the saved time reports (also needs time:read) */
        listTimeReportConfigs: () =>
            call<unknown>("GET", `/api/v1/time-report-configs`),
        /** Read a saved time report (also needs time:read) */
        getTimeReportConfigs: (id: string) =>
            call<unknown>("GET", `/api/v1/time-report-configs/${encodeURIComponent(id)}`),
        /** Run a saved time report, optionally with other filters (also needs time:read) */
        postTimeReportConfigsRun: (id: string, body: { scopeType?: "space" | "project" | "account"; spaceIds?: Array<string>; projectIds?: Array<string>; accountIds?: Array<string>; teamIds?: Array<string>; userIds?: Array<string>; datePreset?: "thisWeek" | "lastWeek" | "thisMonth" | "lastMonth" | "custom"; dateFrom?: string; dateTo?: string; billableOnly?: boolean }) =>
            call<unknown>("POST", `/api/v1/time-report-configs/${encodeURIComponent(id)}/run`, { body }),
    };
}
