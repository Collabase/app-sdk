// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `capacity` area of `/api/v1`. */
export function createCapacityClient(call: ApiCall) {
    return {
        /** Load of people or teams over a window */
        list: (query?: { start?: QueryValue; days?: QueryValue; mode?: QueryValue; teams?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/capacity`, { query }),
        /** Hand a share of a project to a person or a team */
        postAllocations: (body: { projectId: string; userId?: string; teamId?: string; percent: number }) =>
            call<unknown>("POST", `/api/v1/capacity/allocations`, { body }),
        /** Change the size of a share */
        updateAllocations: (allocationId: string, body: { percent: number }) =>
            call<unknown>("PATCH", `/api/v1/capacity/allocations/${encodeURIComponent(allocationId)}`, { body }),
        /** Take a share away */
        removeAllocations: (allocationId: string) =>
            call<unknown>("DELETE", `/api/v1/capacity/allocations/${encodeURIComponent(allocationId)}`),
        /** Projects the person may hand out shares of */
        listAllocationsProjects: (query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/capacity/allocations/projects`, { query }),
        /** Open work items the planner can assign */
        listAssignable: (query?: { q?: QueryValue; spaceId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/capacity/assignable`, { query }),
        /** Team members by free hours in a window */
        listTeamCandidates: (teamId: string, query?: { start?: QueryValue; end?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/capacity/team/${encodeURIComponent(teamId)}/candidates`, { query }),
    };
}
