// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `automation` area of `/api/v1`. */
export function createAutomationClient(call: ApiCall) {
    return {
        /** Rename a connection of a workspace; its value and its flows stay */
        updateConnections: (connectionId: string, body: { displayName: string }) =>
            call<unknown>("PATCH", `/api/v1/automation/connections/${encodeURIComponent(connectionId)}`, { body }),
        /** The published flows that use a connection */
        listConnectionsUsage: (connectionId: string) =>
            call<unknown>("GET", `/api/v1/automation/connections/${encodeURIComponent(connectionId)}/usage`),
        /** List the flows of a workspace */
        listFlows: (query?: { workspaceId?: QueryValue; cursor?: QueryValue; limit?: QueryValue; status?: QueryValue; q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/automation/flows`, { query }),
        /** Create a flow: empty, from a template or from an imported definition */
        postFlows: (body: { workspaceId: string; source: "EMPTY"; name: string } | { workspaceId: string; source: "IMPORT"; name: string; flow: unknown } | { workspaceId: string; source: "TEMPLATE"; name: string; templateId: string }) =>
            call<unknown>("POST", `/api/v1/automation/flows`, { body }),
        /** Get a flow with its draft, published version and open issues */
        getFlows: (flowId: string) =>
            call<unknown>("GET", `/api/v1/automation/flows/${encodeURIComponent(flowId)}`),
        /** Rename a flow */
        updateFlows: (flowId: string, body: { name: string }) =>
            call<unknown>("PATCH", `/api/v1/automation/flows/${encodeURIComponent(flowId)}`, { body }),
        /** Delete a flow with its runs */
        removeFlows: (flowId: string) =>
            call<unknown>("DELETE", `/api/v1/automation/flows/${encodeURIComponent(flowId)}`),
        /** Copy the draft of a flow into a new flow of the same workspace */
        postFlowsDuplicate: (flowId: string, body: { name: string }) =>
            call<unknown>("POST", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/duplicate`, { body }),
        /** The flow as a definition without connection values */
        listFlowsExport: (flowId: string) =>
            call<unknown>("GET", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/export`),
        /** Publish the draft (a sensitive workspace answers REQUESTED and asks an admin) */
        postFlowsPublish: (flowId: string) =>
            call<unknown>("POST", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/publish`),
        /** Start a published flow (optional Idempotency-Key header, kept 24 hours) */
        postFlowsRuns: (flowId: string, body: { payload?: { [key: string]: unknown } }) =>
            call<unknown>("POST", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/runs`, { body }),
        /** Turn a flow on or off */
        postFlowsStatus: (flowId: string, body: { enabled: boolean }) =>
            call<unknown>("POST", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/status`, { body }),
        /** The published versions of a flow, newest first */
        listFlowsVersions: (flowId: string, query?: { cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/versions`, { query }),
        /** One published version of a flow */
        getFlowsVersions: (flowId: string, versionId: string) =>
            call<unknown>("GET", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/versions/${encodeURIComponent(versionId)}`),
        /** Copy a published version into the draft */
        postFlowsVersionsRestore: (flowId: string, versionId: string) =>
            call<unknown>("POST", `/api/v1/automation/flows/${encodeURIComponent(flowId)}/versions/${encodeURIComponent(versionId)}/restore`),
        /** The plugs the editor offers, with their actions and inputs */
        listPlugs: () =>
            call<unknown>("GET", `/api/v1/automation/plugs`),
        /** Upload an own plug as the tarball in the file part (system administrators only) */
        postPlugs: () =>
            call<unknown>("POST", `/api/v1/automation/plugs`),
        /** The plug catalog with what is installed; reading installs nothing */
        listPlugsCatalog: (query?: { q?: QueryValue; origin?: QueryValue; installed?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/automation/plugs/catalog`, { query }),
        /** List the runs of a workspace, newest first */
        listRuns: (query?: { workspaceId?: QueryValue; cursor?: QueryValue; limit?: QueryValue; flowId?: QueryValue; status?: QueryValue; group?: QueryValue; text?: QueryValue; from?: QueryValue; to?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/automation/runs`, { query }),
        /** Get a run with its steps */
        getRuns: (runId: string) =>
            call<unknown>("GET", `/api/v1/automation/runs/${encodeURIComponent(runId)}`),
        /** Stop a run that has not finished; a finished one answers 409 */
        postRunsCancel: (runId: string) =>
            call<unknown>("POST", `/api/v1/automation/runs/${encodeURIComponent(runId)}/cancel`),
        /** The whole output of one step of a run */
        listRunsOutput: (runId: string, query?: { stepPath?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/automation/runs/${encodeURIComponent(runId)}/output`, { query }),
        /** Start a new run from a finished one */
        postRunsRetry: (runId: string, body: { from: "failed-step" | "start"; version: "original" | "published" }) =>
            call<unknown>("POST", `/api/v1/automation/runs/${encodeURIComponent(runId)}/retry`, { body }),
        /** The bundled flow templates and the instance's own */
        listTemplates: () =>
            call<unknown>("GET", `/api/v1/automation/templates`),
        /** List the workspaces the key owner may see */
        listWorkspaces: () =>
            call<unknown>("GET", `/api/v1/automation/workspaces`),
        /** The connections a workspace can use: name, plug, type, status and account, never a value */
        listWorkspacesConnections: (workspaceId: string) =>
            call<unknown>("GET", `/api/v1/automation/workspaces/${encodeURIComponent(workspaceId)}/connections`),
        /** The releases of a workspace, newest first */
        listWorkspacesReleases: (workspaceId: string, query?: { cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/automation/workspaces/${encodeURIComponent(workspaceId)}/releases`, { query }),
        /** The variables of a workspace by name and dates, never a value */
        listWorkspacesVariables: (workspaceId: string) =>
            call<unknown>("GET", `/api/v1/automation/workspaces/${encodeURIComponent(workspaceId)}/variables`),
        /** The automations that act in the space; needs the right to manage the space's members */
        listSpacesAutomations: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/automations`),
    };
}
