// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `service` area of `/api/v1`. */
export function createServiceClient(call: ApiCall) {
    return {
        /** List the organizations and customers with portal access, with a cursor */
        listProjectsServiceAccess: (projectId: string, query?: { q?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/access`, { query }),
        /** The portal settings and the workflow statuses to pick from */
        listProjectsServicePortal: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/portal`),
        /** Save the portal settings keys that are sent */
        putProjectsServicePortal: (projectId: string, body: { enabled?: boolean; title?: string | null; greeting?: string | null; logoUrl?: string | null; bannerUrl?: string | null; accentPreset?: "collabase" | "zinc" | "slate" | "stone" | "gray" | "neutral" | "red" | "rose" | "orange" | "green" | "blue" | "yellow" | "violet"; selfSignup?: "OFF" | "OPEN" | "DOMAINS"; kbRootPageId?: string | null; kbSpaceId?: string; kbWholeSpaceId?: string | null; autoTransitions?: boolean; waitingStatusId?: string | null; inProgressStatusId?: string | null; resolvedStatusId?: string | null; closedStatusId?: string | null; showAssignee?: boolean; agentId?: string | null; mailRequestFormId?: string | null; roadmapProjectId?: string | null; roadmapTaskTypeId?: string | null; roadmapColumns?: Array<{ id: string; name: string; statusIds: Array<string>; icon?: "planned" | "next" | "progress" | "milestone" | "done" | "paused" | "idea" | "launch"; color?: "neutral" | "blue" | "amber" | "green" | "red" | "accent"; description?: string }>; roadmapPublicFieldIds?: Array<string>; roadmapVisibility?: "CUSTOMERS" | "PUBLIC"; roadmapMeta?: { title?: string | null; description?: string | null; ordering?: "votes" | "newest" | "manual"; showSummary?: boolean } }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/service/portal`, { body }),
        /** Which customer texts may go to the AI provider */
        listProjectsServicePortalAi: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/portal/ai`),
        /** The projects the key owner manages and the choices of the picked project and type */
        listProjectsServicePortalRoadmapOptions: (projectId: string, query?: { projectId?: QueryValue; typeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/portal/roadmap-options`, { query }),
        /** List the queues of a service project with the key owner's watching */
        listProjectsServiceQueues: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues`),
        /** Create a queue; a filter that does not compile answers 422 with the place of each problem */
        postProjectsServiceQueues: (projectId: string, body: { name: string; cql: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues`, { body }),
        /** Change name, filter, sort or columns of a queue */
        updateProjectsServiceQueues: (projectId: string, queueId: string, body: { name?: string; cql?: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string> }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues/${encodeURIComponent(queueId)}`, { body }),
        /** Delete a queue */
        removeProjectsServiceQueues: (projectId: string, queueId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues/${encodeURIComponent(queueId)}`),
        /** One page of a queue, 50 by default and 100 at most */
        listProjectsServiceQueuesTickets: (projectId: string, queueId: string, query?: { page?: QueryValue; pageSize?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues/${encodeURIComponent(queueId)}/tickets`, { query }),
        /** Start or stop the watching of a queue by the key owner */
        putProjectsServiceQueuesWatch: (projectId: string, queueId: string, body: { watching: boolean }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues/${encodeURIComponent(queueId)}/watch`, { body }),
        /** The number of tickets in each queue, keyed by queue id */
        listProjectsServiceQueuesCounts: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues/counts`),
        /** Order the queues; the list names every queue once */
        putProjectsServiceQueuesOrder: (projectId: string, body: { ids: Array<string> }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/service/queues/order`, { body }),
        /** List the reply templates; with taskId the placeholders are filled for that ticket */
        listProjectsServiceReplyTemplates: (projectId: string, query?: { taskId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/reply-templates`, { query }),
        /** Create a reply template; unknown placeholders stay text and are named in the answer */
        postProjectsServiceReplyTemplates: (projectId: string, body: { name: string; body: Array<{ [key: string]: unknown }> }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/service/reply-templates`, { body }),
        /** Change a reply template */
        updateProjectsServiceReplyTemplates: (projectId: string, templateId: string, body: { name?: string; body?: Array<{ [key: string]: unknown }> }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/service/reply-templates/${encodeURIComponent(templateId)}`, { body }),
        /** Delete a reply template */
        removeProjectsServiceReplyTemplates: (projectId: string, templateId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/service/reply-templates/${encodeURIComponent(templateId)}`),
        /** List the request forms; needs the project settings right */
        listProjectsServiceRequestForms: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/request-forms`),
        /** Create a request form; a type the project does not offer answers 422 */
        postProjectsServiceRequestForms: (projectId: string, body: { name: string; description?: string | null; icon?: string; groupName?: string | null; taskTypeId: string; fields?: Array<{ customFieldId: string; label?: string; help?: string; required: boolean; order: number }>; defaults?: { priority?: "low" | "medium" | "high" | "highest" | "blocker"; statusId?: string; fieldValues?: { [key: string]: unknown } }; isActive?: boolean }) =>
            call<unknown>("POST", `/api/v1/projects/${encodeURIComponent(projectId)}/service/request-forms`, { body }),
        /** Change a request form */
        updateProjectsServiceRequestForms: (projectId: string, formId: string, body: { name?: string; description?: string | null; icon?: string; groupName?: string | null; taskTypeId?: string; fields?: Array<{ customFieldId: string; label?: string; help?: string; required: boolean; order: number }>; defaults?: { priority?: "low" | "medium" | "high" | "highest" | "blocker"; statusId?: string; fieldValues?: { [key: string]: unknown } }; isActive?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/projects/${encodeURIComponent(projectId)}/service/request-forms/${encodeURIComponent(formId)}`, { body }),
        /** Delete a request form, its tickets stay */
        removeProjectsServiceRequestForms: (projectId: string, formId: string) =>
            call<unknown>("DELETE", `/api/v1/projects/${encodeURIComponent(projectId)}/service/request-forms/${encodeURIComponent(formId)}`),
        /** Statuses, people and groups a form may name for its approval */
        listProjectsServiceRequestFormsApprovalOptions: (projectId: string, query?: { taskTypeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/request-forms/approval-options`, { query }),
        /** Order the request forms; the list names every form once */
        putProjectsServiceRequestFormsOrder: (projectId: string, body: { ids: Array<string> }) =>
            call<unknown>("PUT", `/api/v1/projects/${encodeURIComponent(projectId)}/service/request-forms/order`, { body }),
        /** List the SLA policies with their goals; needs the project settings right */
        listProjectsServiceSlaPolicies: (projectId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/sla-policies`),
        /** Progress of the last recalculation of a policy */
        listProjectsServiceSlaPoliciesRecalculation: (projectId: string, policyId: string) =>
            call<unknown>("GET", `/api/v1/projects/${encodeURIComponent(projectId)}/service/sla-policies/${encodeURIComponent(policyId)}/recalculation`),
        /** List the work calendars and the holiday schemes to choose from */
        listServiceManagementCalendars: () =>
            call<unknown>("GET", `/api/v1/service-management/calendars`),
        /** Create a work calendar */
        postServiceManagementCalendars: (body: { name: string; timeZone: string; weekHours: Array<Array<{ startMinute: number; endMinute: number }>>; holidaySchemeId?: string | null }) =>
            call<unknown>("POST", `/api/v1/service-management/calendars`, { body }),
        /** List the customers the key owner may manage, by name, with a cursor; 404 without the Service Management app */
        listServiceManagementCustomers: (query?: { q?: QueryValue; organizationId?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/service-management/customers`, { query }),
        /** Rename a customer, move them between organizations or change their role */
        updateServiceManagementCustomers: (id: string, body: { name?: string; organizationId?: string | null; role?: "MEMBER" | "ORG_ADMIN" }) =>
            call<unknown>("PATCH", `/api/v1/service-management/customers/${encodeURIComponent(id)}`, { body }),
        /** SLA fulfilment over the service projects the key owner reads */
        listServiceManagementGadgetsSla: (query?: { spaceSlug?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/service-management/gadgets/sla`, { query }),
        /** The most voted work items with their count, never the voters */
        listServiceManagementGadgetsTopVotes: (query?: { spaceSlug?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/service-management/gadgets/top-votes`, { query }),
        /** List the customer organizations by name, with a cursor */
        listServiceManagementOrganizations: (query?: { q?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/service-management/organizations`, { query }),
        /** Create an organization; a taken name or domain answers 409 */
        postServiceManagementOrganizations: (body: { name: string; domains?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/service-management/organizations`, { body }),
        /** Rename an organization or replace its domains */
        updateServiceManagementOrganizations: (id: string, body: { name?: string; domains?: Array<string> }) =>
            call<unknown>("PATCH", `/api/v1/service-management/organizations/${encodeURIComponent(id)}`, { body }),
        /** List the spaces the key owner may read, at most 500 */
        listServiceManagementPortalSpaces: () =>
            call<unknown>("GET", `/api/v1/service-management/portal-spaces`),
        /** A draft answer to the customer as text; nothing is sent, the AI budget counts */
        postTasksReplyDraft: (taskId: string) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/reply-draft`),
        /** List the customers that may be named as requester, narrowed by q */
        listTasksRequester: (taskId: string, query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/requester`, { query }),
        /** Name a customer as requester; the customer gets the receipt once */
        putTasksRequester: (taskId: string, body: { customerId: string }) =>
            call<unknown>("PUT", `/api/v1/tasks/${encodeURIComponent(taskId)}/requester`, { body }),
        /** Requester, organization, shares, SLA clocks, approval and AI suggestion of a service ticket */
        listTasksServiceContext: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/service-context`),
        /** Apply the AI suggestion and answer the new context; 409 once decided */
        postTasksTriageAccept: (taskId: string) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/triage/accept`),
        /** Set the AI suggestion aside and answer the new context */
        postTasksTriageDismiss: (taskId: string) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/triage/dismiss`),
    };
}
