// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `finance` area of `/api/v1`. */
export function createFinanceClient(call: ApiCall) {
    return {
        /** Cost roll-up over every project whose costs the person may see */
        listCosts: (query?: { from?: QueryValue; to?: QueryValue; portfolioId?: QueryValue; spaceId?: QueryValue; projectId?: QueryValue; costTypeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/costs`, { query }),
        /** Budget, actual, remaining and forecast of a project */
        listProjectsCosts: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/costs`),
        /** Book a cost on the project */
        postProjectsCosts: (projectId: string, body: { description: string; amount: number; quantity?: number; currency: string; incurredOn: string; costTypeId?: string | null; kind?: "PLANNED" | "ACTUAL" }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/costs`, { body }),
        /** Change a cost booked on the project */
        updateProjectsCosts: (projectId: string, costId: string, body: { description?: string; amount?: number; quantity?: number; currency?: string; incurredOn?: string; costTypeId?: string | null; kind?: "PLANNED" | "ACTUAL" }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/costs/${encodeURIComponent(costId)}`, { body }),
        /** Remove a cost booked on the project */
        removeProjectsCosts: (projectId: string, costId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/costs/${encodeURIComponent(costId)}`),
        /** List the costs booked on the project, newest first */
        listProjectsCostsEntries: (projectId: string, query?: { page?: QueryValue; pageSize?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/costs/entries`, { query }),
        /** Time value and one-off costs of a work item */
        listTasksCosts: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/costs`),
        /** Book a cost on a work item */
        postTasksCosts: (taskId: string, body: { description: string; amount: number; quantity?: number; currency: string; incurredOn: string; costTypeId?: string | null; kind?: "PLANNED" | "ACTUAL" }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/costs`, { body }),
        /** Change a cost of a work item */
        updateTasksCosts: (taskId: string, costId: string, body: { description?: string; amount?: number; quantity?: number; currency?: string; incurredOn?: string; costTypeId?: string | null; kind?: "PLANNED" | "ACTUAL" }) =>
            call<unknown>("PATCH", `/api/v1/tasks/${encodeURIComponent(taskId)}/costs/${encodeURIComponent(costId)}`, { body }),
        /** Remove a cost of a work item */
        removeTasksCosts: (taskId: string, costId: string) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/costs/${encodeURIComponent(costId)}`),
    };
}
