// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `projects` area of `/api/v1`. */
export function createProjectsClient(call: ApiCall) {
    return {
        /** Search the labels of the spaces the key's owner may open */
        listLabelsSearch: (query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/labels/search`, { query }),
        /** List the published templates a project can be created from */
        listProjectTemplates: () =>
            call<unknown>("GET", `/api/v1/project-templates`),
        /** List the project fields a published template asks for */
        listProjectTemplatesProjectFields: (templateId: string) =>
            call<unknown>("GET", `/api/v1/project-templates/${encodeURIComponent(templateId)}/project-fields`),
        /** List the projects the key's owner may open, newest first */
        list: (query?: { cursor?: QueryValue; limit?: QueryValue; spaceId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects`, { query }),
        /** Get a project; a private or unknown project answers 404 */
        get: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}`),
        /** List the baselines, newest first */
        listBaselines: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/baselines`),
        /** Freeze the dates of all work items and milestones as a baseline */
        postBaselines: (projectId: string, body: { name: string; description?: string }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/baselines`, { body }),
        /** Rename a baseline */
        updateBaselines: (projectId: string, baselineId: string, body: { name?: string; description?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/baselines/${encodeURIComponent(baselineId)}`, { body }),
        /** Remove a baseline */
        removeBaselines: (projectId: string, baselineId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/baselines/${encodeURIComponent(baselineId)}`),
        /** Make a baseline the one the timeline compares against */
        postBaselinesActivate: (projectId: string, baselineId: string) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/baselines/${encodeURIComponent(baselineId)}/activate`),
        /** List the field collections of the project */
        listFieldCollections: (projectId: string, query?: { taskTypeId?: QueryValue; showOnCreate?: QueryValue; forWorkItem?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/field-collections`, { query }),
        /** Set the field collections the project uses; a project that follows a template answers 409 */
        updateFieldCollections: (projectId: string, body: { collectionIds: Array<string> }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/field-collections`, { body }),
        /** The project home as the person sees it; the standard home is created on the first read */
        listHomeDashboard: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/home-dashboard`),
        /** Counts of the project home: status buckets, overdue, due soon, workload, active sprint */
        listHomeStats: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/home-stats`),
        /** Turn the project into a service project or back */
        updateKind: (projectId: string, body: { kind: "STANDARD" | "SERVICE" }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/kind`, { body }),
        /** List the web links of the project */
        listLinks: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/links`),
        /** Add a web link */
        postLinks: (projectId: string, body: { title: string; url: string; isInheritable?: boolean }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/links`, { body }),
        /** Change a web link */
        updateLinks: (projectId: string, linkId: string, body: { title?: string; url?: string; isInheritable?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/links/${encodeURIComponent(linkId)}`, { body }),
        /** Remove a web link; copies on work items stay */
        removeLinks: (projectId: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/links/${encodeURIComponent(linkId)}`),
        /** List the members and their project roles */
        listMembers: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/members`),
        /** Get the name, tabs and template key of the project */
        listMeta: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/meta`),
        /** List the milestones, by due date */
        listMilestones: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/milestones`),
        /** Add a milestone; a project that follows a template answers 409 */
        postMilestones: (projectId: string, body: { name: string; description?: string | null; dueDate: string; phaseId?: string | null; ownerId?: string | null; order?: number }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/milestones`, { body }),
        /** Change a milestone */
        updateMilestones: (projectId: string, milestoneId: string, body: { name?: string; description?: string | null; dueDate?: string; phaseId?: string | null; ownerId?: string | null; order?: number; status?: "OPEN" | "AT_RISK" | "REACHED" | "MISSED" }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/milestones/${encodeURIComponent(milestoneId)}`, { body }),
        /** Remove a milestone; pinned work items are detached */
        removeMilestones: (projectId: string, milestoneId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/milestones/${encodeURIComponent(milestoneId)}`),
        /** The top-level work items for the mindmap, at most 500 */
        listMindmap: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/mindmap`),
        /** List the phases in order */
        listPhases: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/phases`),
        /** Add a phase */
        postPhases: (projectId: string, body: { name: string; description?: string | null; startDate?: string | null; endDate?: string | null; order?: number }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/phases`, { body }),
        /** Change a phase; its state moves only through a transition */
        updatePhases: (projectId: string, phaseId: string, body: { name?: string; description?: string | null; startDate?: string | null; endDate?: string | null; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}`, { body }),
        /** Remove a phase */
        removePhases: (projectId: string, phaseId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}`),
        /** Close a phase without a gate and start the next one */
        postPhasesComplete: (projectId: string, phaseId: string) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}/complete`),
        /** Get the gate of a phase with its decisions */
        listPhasesGate: (projectId: string, phaseId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}/gate`),
        /** Set the gate of a phase */
        putPhasesGate: (projectId: string, phaseId: string, body: { name: string; criteria: Array<string>; milestoneId?: string | null }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}/gate`, { body }),
        /** Remove the gate of a phase */
        removePhasesGate: (projectId: string, phaseId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}/gate`),
        /** Skip a phase without a gate */
        postPhasesSkip: (projectId: string, phaseId: string) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/${encodeURIComponent(phaseId)}/skip`),
        /** List the phase models the project can import */
        listPhasesImport: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/import`),
        /** Append the phases, gates and milestones of a phase model */
        postPhasesImport: (projectId: string, body: { templateId: string }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/phases/import`, { body }),
        /** Get the project profile */
        listProfile: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/profile`),
        /** Save the project profile as a whole */
        putProfile: (projectId: string, body: { customFields?: { [key: string]: string | number | boolean | null | Array<string> | { lat: number; lng: number; address?: string; zoom?: number } }; startDate: string | null; dueDate: string | null }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/profile`, { body }),
        /** List the quick filters of the project */
        listQuickFilters: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/quick-filters`),
        /** Add a quick filter, at most ten per project */
        postQuickFilters: (projectId: string, body: { name: string; cqlText?: string; searchFilterId?: string; order?: number }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/quick-filters`, { body }),
        /** Change a quick filter */
        updateQuickFilters: (projectId: string, id: string, body: { name?: string; cqlText?: string; searchFilterId?: string; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/quick-filters/${encodeURIComponent(id)}`, { body }),
        /** Remove a quick filter */
        removeQuickFilters: (projectId: string, id: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/quick-filters/${encodeURIComponent(id)}`),
        /** List the scenarios, open ones first, at most 30 */
        listScenarios: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios`),
        /** Open a scenario */
        postScenarios: (projectId: string, body: { name: string; description?: string }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios`, { body }),
        /** Read a scenario with the overrides the person may see */
        getScenarios: (projectId: string, scenarioId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios/${encodeURIComponent(scenarioId)}`),
        /** Rename an open scenario or discard it */
        updateScenarios: (projectId: string, scenarioId: string, body: { name?: string; description?: string | null; status?: "DISCARDED" }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios/${encodeURIComponent(scenarioId)}`, { body }),
        /** Write the chosen overrides into the live plan, as far as the person may change each item */
        postScenariosAdopt: (projectId: string, scenarioId: string, body: { changeIds: Array<string>; acceptBaseChanged?: boolean }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios/${encodeURIComponent(scenarioId)}/adopt`, { body }),
        /** Set field overrides of an open scenario, at most 500 per request */
        putScenariosChanges: (projectId: string, scenarioId: string, body: { changes: Array<{ taskId?: string; milestoneId?: string; field: "START" | "DUE" | "ESTIMATE" | "ASSIGNEE" | "MILESTONE_DUE"; value: string | number }> }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios/${encodeURIComponent(scenarioId)}/changes`, { body }),
        /** What adopting the scenario would do to each override */
        listScenariosReview: (projectId: string, scenarioId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/scenarios/${encodeURIComponent(scenarioId)}/review`),
        /** List the status reports, newest period first */
        listStatusReports: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports`),
        /** Open the first revision of a period */
        postStatusReports: (projectId: string, body: { year: number; month: number }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports`, { body }),
        /** Read one report; figures are frozen once approved */
        getStatusReports: (projectId: string, reportId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}`),
        /** Edit a draft against the version the author read */
        updateStatusReports: (projectId: string, reportId: string, body: { baseUpdatedAt: string; sections?: { overview?: string | Array<unknown>; objectiveAssessment?: string | Array<unknown>; results?: string | Array<unknown>; effort?: string | Array<unknown>; costs?: string | Array<unknown>; schedule?: string | Array<unknown>; problemsMeasures?: string | Array<unknown>; risks?: string | Array<unknown>; outlook?: string | Array<unknown>; managementAttentionReason?: string }; health?: "ON_TRACK" | "AT_RISK" | "OFF_TRACK"; managementAttention?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}`, { body }),
        /** Discard a draft */
        removeStatusReports: (projectId: string, reportId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}`),
        /** Approve a submitted report and freeze its figures; needs the decide right */
        postStatusReportsApprove: (projectId: string, reportId: string, body: { comment?: string }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}/approve`, { body }),
        /** Return a submitted report to its author with a reason; needs the decide right */
        postStatusReportsReject: (projectId: string, reportId: string, body: { comment: string }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}/reject`, { body }),
        /** Open a correction of an approved report as the next revision */
        postStatusReportsRevise: (projectId: string, reportId: string) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}/revise`),
        /** Submit a draft for review */
        postStatusReportsSubmit: (projectId: string, reportId: string) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/status-reports/${encodeURIComponent(reportId)}/submit`),
        /** Suspend, cancel, resume or complete the project by hand (action: suspend, cancel, resume, complete) */
        postStatus: (projectId: string, action: string) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/status/${encodeURIComponent(action)}`),
        /** List the statuses of the workflow the project follows */
        listStatuses: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/statuses`),
        /** List the task groups in order */
        listTaskGroups: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/task-groups`),
        /** Add a task group */
        postTaskGroups: (projectId: string, body: { name: string; order?: number }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/task-groups`, { body }),
        /** Rename or move a task group */
        updateTaskGroups: (projectId: string, groupId: string, body: { name?: string; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/task-groups/${encodeURIComponent(groupId)}`, { body }),
        /** Remove a task group */
        removeTaskGroups: (projectId: string, groupId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/task-groups/${encodeURIComponent(groupId)}`),
        /** List the work item types a project offers, with default and order */
        listTaskTypes: (projectId: string, query?: { includeRetired?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/task-types`, { query }),
        /** Offer a catalog work item type in the project */
        postTaskTypes: (projectId: string, body: { taskTypeId: string }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/task-types`, { body }),
        /** Set the order and the default of the offered types */
        updateTaskTypes: (projectId: string, body: { order: Array<string>; defaultTaskTypeId: string }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/task-types`, { body }),
        /** Stop offering a work item type; 409 while work items carry it */
        removeTaskTypes: (projectId: string, taskTypeId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/task-types/${encodeURIComponent(taskTypeId)}`),
        /** The plan against a baseline, the active one by default; null without a baseline */
        listTimelineCompare: (projectId: string, query?: { baselineId?: QueryValue; scenarioId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/timeline/compare`, { query }),
        /** Critical path over the dated work items, optionally under a scenario */
        listTimelineCriticalPath: (projectId: string, query?: { scenarioId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/timeline/critical-path`, { query }),
        /** Count the work items a move to another workflow would leave without a status */
        listWorkflowUsage: (projectId: string, query?: { newWorkflowId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/workflow-usage`, { query }),
        /** The order of the projects the person set for their own sidebar */
        listSpacesProjectOrder: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/project-order`),
        /** Replace that order; it grants and hides nothing */
        putSpacesProjectOrder: (spaceId: string, body: { projectIds: Array<string> }) =>
            call<unknown>("PUT", `/api/v1/spaces/${encodeURIComponent(spaceId)}/project-order`, { body }),
        /** List the catalog of work item types */
        listTaskTypes74: () =>
            call<unknown>("GET", `/api/v1/task-types`),
    };
}
