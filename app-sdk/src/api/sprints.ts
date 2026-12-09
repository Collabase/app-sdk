// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `sprints` area of `/api/v1`. */
export function createSprintsClient(call: ApiCall) {
    return {
        /** List the sprints without their work items, at most 500 */
        listProjectsSprints: (projectId: string, query?: { activeOnly?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints`, { query }),
        /** Create a planned sprint */
        postProjectsSprints: (projectId: string, body: { name: string; goal?: string | null; startDate?: string | null; endDate?: string | null }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints`, { body }),
        /** Change a sprint or start it with status ACTIVE; only one sprint is active at a time */
        updateProjectsSprints: (projectId: string, sprintId: string, body: { status?: "PLANNED" | "ACTIVE"; name?: string; goal?: string | null; startDate?: string | null; endDate?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/${encodeURIComponent(sprintId)}`, { body }),
        /** Remove a sprint; its work items return to the backlog */
        removeProjectsSprints: (projectId: string, sprintId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/${encodeURIComponent(sprintId)}`),
        /** Burndown series of one sprint */
        listProjectsSprintsBurndown: (projectId: string, sprintId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/${encodeURIComponent(sprintId)}/burndown`),
        /** Complete a sprint, freeze what it delivered and file the unfinished work */
        postProjectsSprintsComplete: (projectId: string, sprintId: string, body: { unfinishedAction: "backlog" | "next"; nextSprintId?: string | null }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/${encodeURIComponent(sprintId)}/complete`, { body }),
        /** Work items added or removed after the sprint began; needs the right to see the work */
        listProjectsSprintsScopeChanges: (projectId: string, sprintId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/${encodeURIComponent(sprintId)}/scope-changes`),
        /** Put work items into the sprint or take them out, at most 100 at a time */
        updateProjectsSprintsTasks: (projectId: string, sprintId: string, body: { taskIds: Array<string>; action: "assign" | "unassign" }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/${encodeURIComponent(sprintId)}/tasks`, { body }),
        /** Velocity of the active and completed sprints */
        listProjectsSprintsVelocity: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/sprints/velocity`),
    };
}
