// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `time` area of `/api/v1`. */
export function createTimeClient(call: ApiCall) {
    return {
        /** List the absences of one person in a window */
        listAbsences: (query?: { userId?: QueryValue; from?: QueryValue; to?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/absences`, { query }),
        /** Enter an absence */
        postAbsences: (body: { userId?: string; type: "VACATION" | "SICK" | "MILITARY" | "TRAINING" | "PARENTAL" | "OTHER"; startDate: string; endDate: string; halfDay?: boolean; comment?: string }) =>
            call<unknown>("POST", `/api/v1/absences`, { body }),
        /** Remove an absence */
        removeAbsences: (id: string) =>
            call<unknown>("DELETE", `/api/v1/absences/${encodeURIComponent(id)}`),
        /** Booked time of a project: totals, daily chart, latest entries */
        listProjectsTimeSummary: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/time-summary`),
        /** List the time accounts */
        listTimeAccounts: () =>
            call<unknown>("GET", `/api/v1/time-accounts`),
        /** Time entries of the token owner; a system admin may read another person's with userId */
        listTimeEntries: (query?: { from?: QueryValue; to?: QueryValue; projectId?: QueryValue; userId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/time-entries`, { query }),
        /** Books time for the token owner, or for another person with the right to book their time */
        postTimeEntries: (body: { userId?: string; taskId?: string | null; projectId?: string | null; teamId?: string | null; accountId?: string | null; startTime: string; endTime: string; billable?: boolean; billablePercent?: number; description?: string | null; attributeValues?: Array<{ attributeId: string; value: unknown }> }) =>
            call<unknown>("POST", `/api/v1/time-entries`, { body }),
        /** One of the token owner's own time entries */
        getTimeEntries: (id: string) =>
            call<unknown>("GET", `/api/v1/time-entries/${encodeURIComponent(id)}`),
        /** Changes a time entry; a locked period refuses */
        updateTimeEntries: (id: string, body: { userId?: string; taskId?: string | null; projectId?: string | null; teamId?: string | null; accountId?: string | null; startTime?: string; endTime?: string; billable?: boolean; billablePercent?: number; description?: string | null; attributeValues?: Array<{ attributeId: string; value: unknown }> }) =>
            call<unknown>("PATCH", `/api/v1/time-entries/${encodeURIComponent(id)}`, { body }),
        /** Removes a time entry; a locked period refuses */
        removeTimeEntries: (id: string) =>
            call<unknown>("DELETE", `/api/v1/time-entries/${encodeURIComponent(id)}`),
        /** Work items the person may book time on */
        listTimeEntriesWorkItems: (query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/time-entries/work-items`, { query }),
        /** Save a time report (also needs reports:read) */
        postTimeReportConfigs: (body: { name: string; filters: { scopeType?: "space" | "project" | "account"; spaceIds?: Array<string>; projectIds?: Array<string>; accountIds?: Array<string>; teamIds?: Array<string>; userIds?: Array<string>; datePreset?: "thisWeek" | "lastWeek" | "thisMonth" | "lastMonth" | "custom"; dateFrom?: string; dateTo?: string; billableOnly?: boolean } }) =>
            call<unknown>("POST", `/api/v1/time-report-configs`, { body }),
        /** Change a saved time report (also needs reports:read) */
        updateTimeReportConfigs: (id: string, body: { name?: string; filters?: { scopeType?: "space" | "project" | "account"; spaceIds?: Array<string>; projectIds?: Array<string>; accountIds?: Array<string>; teamIds?: Array<string>; userIds?: Array<string>; datePreset?: "thisWeek" | "lastWeek" | "thisMonth" | "lastMonth" | "custom"; dateFrom?: string; dateTo?: string; billableOnly?: boolean } }) =>
            call<unknown>("PATCH", `/api/v1/time-report-configs/${encodeURIComponent(id)}`, { body }),
        /** Remove a saved time report (also needs reports:read) */
        removeTimeReportConfigs: (id: string) =>
            call<unknown>("DELETE", `/api/v1/time-report-configs/${encodeURIComponent(id)}`),
        /** List the own timesheet periods */
        listTimesheetPeriods: () =>
            call<unknown>("GET", `/api/v1/timesheet-periods`),
        /** Submit the own period for review */
        postTimesheetPeriodsSubmit: (id: string) =>
            call<unknown>("POST", `/api/v1/timesheet-periods/${encodeURIComponent(id)}/submit`),
        /** The period of the current month, created as a draft if missing */
        listTimesheetPeriodsCurrent: () =>
            call<unknown>("GET", `/api/v1/timesheet-periods/current`),
        /** List the extra fields of a time entry */
        listWorklogAttributes: () =>
            call<unknown>("GET", `/api/v1/worklog-attributes`),
    };
}
