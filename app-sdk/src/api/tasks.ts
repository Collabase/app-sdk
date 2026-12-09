// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `tasks` area of `/api/v1`. */
export function createTasksClient(call: ApiCall) {
    return {
        /** Work items of the space by title or key, only those the person may reach */
        listSpacesTasksSearch: (spaceId: string, query?: { q?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/tasks/search`, { query }),
        /** List work items */
        list: (query?: { projectId?: QueryValue; spaceId?: QueryValue; statusId?: QueryValue; assigneeId?: QueryValue; updatedSince?: QueryValue; cursor?: QueryValue; take?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks`, { query }),
        /** Create a work item (optional Idempotency-Key header) */
        create: (body: { projectId: string; title: string; description?: string; taskTypeId?: string; assigneeId?: string; teamId?: string; priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"; startDate?: string; dueDate?: string; timeEstimate?: number }) =>
            call<unknown>("POST", `/api/v1/tasks`, { body }),
        /** Get a work item */
        get: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}`),
        /** Update a work item */
        update: (taskId: string, body: { baseUpdatedAt: string; title?: string; description?: string; priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"; assigneeId?: string | null; teamId?: string | null; projectMilestoneId?: string | null; startDate?: string | null; dueDate?: string | null; timeEstimate?: number | null }) =>
            call<unknown>("PATCH", `/api/v1/tasks/${encodeURIComponent(taskId)}`, { body }),
        /** Whether files may be attached to a work item */
        listAttachmentPolicy: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/attachment-policy`),
        /** Related work items that can follow to Done or Closed */
        listCascadeStatus: (taskId: string, query?: { category?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/cascade-status`, { query }),
        /** Move the chosen related work items to Done or Closed */
        postCascadeStatus: (taskId: string, body: { category: "DONE" | "CLOSED"; taskIds: Array<string> }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/cascade-status`, { body }),
        /** List the checklist of a work item */
        listChecklists: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/checklists`),
        /** Add an item to the checklist */
        postChecklists: (taskId: string, body: { title: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/checklists`, { body }),
        /** Change a checklist item */
        updateChecklists: (taskId: string, checklistId: string, body: { title?: string; isDone?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/tasks/${encodeURIComponent(taskId)}/checklists/${encodeURIComponent(checklistId)}`, { body }),
        /** Remove a checklist item */
        removeChecklists: (taskId: string, checklistId: string) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/checklists/${encodeURIComponent(checklistId)}`),
        /** List the sub-items of a work item (at most 200) */
        listChildren: (taskId: string, query?: { sort?: QueryValue; order?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/children`, { query }),
        /** Copy a work item */
        postClone: (taskId: string) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/clone`),
        /** Relation graph of a work item */
        listGraph: (taskId: string, query?: { depth?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/graph`, { query }),
        /** Change history */
        listHistory: (taskId: string, query?: { cursor?: QueryValue; take?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/history`, { query }),
        /** List the labels of a work item */
        listLabels: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/labels`),
        /** Put a label on a work item */
        postLabels: (taskId: string, body: { name: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/labels`, { body }),
        /** Take a label off a work item */
        removeLabels: (taskId: string, query?: { labelId?: QueryValue }) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/labels`, { query }),
        /** List the links of a work item */
        listLinks: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/links`),
        /** Link to another work item (idempotent) */
        postLinks: (taskId: string, body: { targetTaskId: string; relationType?: string; dependencyType?: string; lagDays?: number }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/links`, { body }),
        /** Remove a link */
        removeLinks: (taskId: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/links/${encodeURIComponent(linkId)}`),
        /** Move a work item with its subtree to another project */
        postMove: (taskId: string, body: { targetProjectId: string; targetTaskTypeId?: string | null; statusMapping: { [key: string]: string }; baseUpdatedAt: string; subtreeTaskIds: Array<string> }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/move`, { body }),
        /** What moving a work item to another project would change */
        listMovePlan: (taskId: string, query?: { targetProjectId?: QueryValue; targetTaskTypeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/move/plan`, { query }),
        /** List the pages linked to a work item */
        listPageLinks: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/page-links`),
        /** Link a page to a work item */
        postPageLinks: (taskId: string, body: { pageId: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/page-links`, { body }),
        /** Remove a page link */
        removePageLinks: (taskId: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/page-links/${encodeURIComponent(linkId)}`),
        /** List the customers a ticket can be shared with */
        listShares: (taskId: string, query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/shares`, { query }),
        /** Replace the customer shares of a ticket */
        putShares: (taskId: string, body: { userIds: Array<string>; organizationId?: string | null }) =>
            call<unknown>("PUT", `/api/v1/tasks/${encodeURIComponent(taskId)}/shares`, { body }),
        /** Change the status */
        postTransition: (taskId: string, body: { statusId: string; transitionId?: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/transition`, { body }),
        /** Allowed status changes */
        listTransitions: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/transitions`),
        /** List the votes of a roadmap entry, or with q the customers a vote can be recorded for */
        listVotes: (taskId: string, query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/votes`, { query }),
        /** Record a vote for a customer */
        postVotes: (taskId: string, body: { customerId: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/votes`, { body }),
        /** List web links */
        listWebLinks: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/web-links`),
        /** Add a web link */
        postWebLinks: (taskId: string, body: { title: string; url: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/web-links`, { body }),
        /** Change a web link */
        updateWebLinks: (taskId: string, linkId: string, body: { title?: string; url?: string }) =>
            call<unknown>("PATCH", `/api/v1/tasks/${encodeURIComponent(taskId)}/web-links/${encodeURIComponent(linkId)}`, { body }),
        /** Remove a web link */
        removeWebLinks: (taskId: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/web-links/${encodeURIComponent(linkId)}`),
        /** Statuses and transitions of the workflow of a work item */
        listWorkflow: (taskId: string) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/workflow`),
        /** Create up to 100 work items in one project (optional Idempotency-Key header) */
        postBulk: (body: { projectId: string; taskTypeId?: string; labelName?: string; items: Array<{ title: string; description?: string }> }) =>
            call<unknown>("POST", `/api/v1/tasks/bulk`, { body }),
        /** Change up to 100 work items, each with its own baseUpdatedAt */
        updateBulk: (body: { items: Array<{ baseUpdatedAt: string; title?: string; description?: string; priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"; assigneeId?: string | null; teamId?: string | null; projectMilestoneId?: string | null; startDate?: string | null; dueDate?: string | null; timeEstimate?: number | null; id: string }> }) =>
            call<unknown>("PATCH", `/api/v1/tasks/bulk`, { body }),
        /** Set the planned dates of up to 100 work items of one project */
        updateDates: (body: { updates: Array<{ id: string; startDate?: string | null; dueDate?: string | null }>; projectId: string }) =>
            call<unknown>("PATCH", `/api/v1/tasks/dates`, { body }),
        /** Projects the person may create work items in */
        listMoveTargets: (query?: { cursor?: QueryValue; take?: QueryValue; search?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/move-targets`, { query }),
        /** Where a key that once lived in a project points now */
        listMoved: (query?: { projectId?: QueryValue; key?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/moved`, { query }),
        /** Table rows of up to 100 work items by id */
        postWorkItems: (body: { ids: Array<string> }) =>
            call<unknown>("POST", `/api/v1/tasks/work-items`, { body }),
    };
}
