// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `crm` area of `/api/v1`. */
export function createCrmClient(call: ApiCall) {
    return {
        /** One page of records of a type that look like the same company or person */
        listDuplicates: (query?: { typeKey?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/duplicates`, { query }),
        /** Projects, pages or registry objects that can be attached to a record */
        listExternalTargets: (query?: { kind?: QueryValue; q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/external-targets`, { query }),
        /** Download a file of a record the key owner may read */
        getFiles: (fileId: string) =>
            call<unknown>("GET", `/api/v1/crm/files/${encodeURIComponent(fileId)}`),
        /** Delete a file of a record */
        removeFiles: (fileId: string) =>
            call<unknown>("DELETE", `/api/v1/crm/files/${encodeURIComponent(fileId)}`),
        /** An Office file as PDF; 404 for a type without preview */
        listFilesPreview: (fileId: string) =>
            call<unknown>("GET", `/api/v1/crm/files/${encodeURIComponent(fileId)}/preview`),
        /** List the lists the key owner may open */
        listLists: (query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/lists`, { query }),
        /** Create a static or dynamic list */
        postLists: (body: { name: string; typeKey: string; kind: "STATIC" | "DYNAMIC"; cql?: string; visibility?: "PRIVATE" | "SHARED"; groupId?: string | null }) =>
            call<unknown>("POST", `/api/v1/crm/lists`, { body }),
        /** Get a list with its columns and sharing */
        getLists: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/lists/${encodeURIComponent(id)}`),
        /** Change a list the key owner owns */
        updateLists: (id: string, body: { name?: string; cql?: string; visibility?: "PRIVATE" | "SHARED"; groupId?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/crm/lists/${encodeURIComponent(id)}`, { body }),
        /** Delete a list; its records stay */
        removeLists: (id: string) =>
            call<unknown>("DELETE", `/api/v1/crm/lists/${encodeURIComponent(id)}`),
        /** Add a column to a list */
        postListsColumns: (id: string, body: { name: string; type: "TEXT" | "NUMBER" | "DATE" | "SELECT" | "CHECKBOX"; options?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/crm/lists/${encodeURIComponent(id)}/columns`, { body }),
        /** Rename a column or change its options or order */
        updateListsColumns: (id: string, body: { id: string; name?: string; options?: Array<string>; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/crm/lists/${encodeURIComponent(id)}/columns`, { body }),
        /** Delete a column with its cell values */
        removeListsColumns: (id: string, body: { id: string }) =>
            call<unknown>("DELETE", `/api/v1/crm/lists/${encodeURIComponent(id)}/columns`, { body }),
        /** One page of the entries of a list with their cell values */
        listListsEntries: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/lists/${encodeURIComponent(id)}/entries`, { query }),
        /** Add records to a list the key owner may change */
        postListsEntries: (id: string, body: { recordIds: Array<string> }) =>
            call<unknown>("POST", `/api/v1/crm/lists/${encodeURIComponent(id)}/entries`, { body }),
        /** Remove entries from a list by entry id; the records stay */
        removeListsEntries: (id: string, body: { entryIds: Array<string> }) =>
            call<unknown>("DELETE", `/api/v1/crm/lists/${encodeURIComponent(id)}/entries`, { body }),
        /** Set or clear cells of one entry */
        updateListsEntriesValues: (id: string, entryId: string, body: { values: Array<{ columnId: string; value: string | number | boolean | null }> }) =>
            call<unknown>("PATCH", `/api/v1/crm/lists/${encodeURIComponent(id)}/entries/${encodeURIComponent(entryId)}/values`, { body }),
        /** Share a list with a person or a group, or change their right to edit */
        postListsShares: (id: string, body: { userId?: string; groupId?: string; canEdit?: boolean }) =>
            call<unknown>("POST", `/api/v1/crm/lists/${encodeURIComponent(id)}/shares`, { body }),
        /** Withdraw one share of a list */
        removeListsShares: (id: string, body: { shareId: string }) =>
            call<unknown>("DELETE", `/api/v1/crm/lists/${encodeURIComponent(id)}/shares`, { body }),
        /** People and groups a list can be shared with, found by name */
        listListsAudience: (query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/lists/audience`, { query }),
        /** The folders the key owner keeps lists in */
        listListsGroups: () =>
            call<unknown>("GET", `/api/v1/crm/lists/groups`),
        /** Create a folder for lists */
        postListsGroups: (body: { name: string; visibility?: "PRIVATE" | "SHARED" }) =>
            call<unknown>("POST", `/api/v1/crm/lists/groups`, { body }),
        /** Rename a folder, change its visibility or order */
        updateListsGroups: (body: { id: string; name?: string; visibility?: "PRIVATE" | "SHARED"; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/crm/lists/groups`, { body }),
        /** Delete a folder; its lists move to the top level */
        removeListsGroups: (body: { id: string }) =>
            call<unknown>("DELETE", `/api/v1/crm/lists/groups`, { body }),
        /** What is known for the next meetings of a company; also needs meetings:read */
        listMeetingBriefings: (query?: { recordId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/meeting-briefings`, { query }),
        /** The links between records and meetings of one record, one meeting or the key owner; also needs meetings:read */
        listMeetingLinks: () =>
            call<unknown>("GET", `/api/v1/crm/meeting-links`),
        /** Confirm a suggested link between a meeting and a record; also needs meetings:write */
        updateMeetingLinks: (body: { linkId: string; status: "CONFIRMED"; recordId?: string }) =>
            call<unknown>("PATCH", `/api/v1/crm/meeting-links`, { body }),
        /** Decline a suggestion or remove a link; also needs meetings:write */
        removeMeetingLinks: (body: { linkId: string }) =>
            call<unknown>("DELETE", `/api/v1/crm/meeting-links`, { body }),
        /** The entries of the CRM sidebar the key owner's roles allow */
        listNavigation: () =>
            call<unknown>("GET", `/api/v1/crm/navigation`),
        /** List the notes the key owner may read, of one record or of all */
        listNotes: (query?: { recordId?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/notes`, { query }),
        /** Create a note on one or more records */
        postNotes: (body: { id?: string; title: string; body: Array<{ [key: string]: unknown }>; visibility?: "PRIVATE" | "SHARED" | "ALL"; kind?: "NOTE" | "CALL" | "EMAIL" | "VISIT"; direction?: "INBOUND" | "OUTBOUND"; outcome?: "REACHED" | "VOICEMAIL" | "NO_ANSWER"; occurredAt?: string; targetIds: Array<string>; grants?: Array<{ userId: string } | { groupId: string }> }) =>
            call<unknown>("POST", `/api/v1/crm/notes`, { body }),
        /** Get a note the key owner may read */
        getNotes: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/notes/${encodeURIComponent(id)}`),
        /** Change a note against the version read (baseUpdatedAt); a newer version answers 409 */
        updateNotes: (id: string, body: { baseUpdatedAt: string; title?: string; body?: Array<{ [key: string]: unknown }>; visibility?: "PRIVATE" | "SHARED" | "ALL"; grants?: Array<{ userId: string } | { groupId: string }> }) =>
            call<unknown>("PATCH", `/api/v1/crm/notes/${encodeURIComponent(id)}`, { body }),
        /** Delete a note the key owner may delete */
        removeNotes: (id: string) =>
            call<unknown>("DELETE", `/api/v1/crm/notes/${encodeURIComponent(id)}`),
        /** People and groups a note can be shared with, found by name */
        listNotesAudience: (query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/notes/audience`, { query }),
        /** The types of record and their fields as the key owner's roles let them use them */
        listObjectTypes: () =>
            call<unknown>("GET", `/api/v1/crm/object-types`),
        /** List the records of one type, filtered by a query and sorted, with a cursor */
        listRecords: (query?: { typeKey?: QueryValue; cql?: QueryValue; sort?: QueryValue; columns?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/records`, { query }),
        /** Create a record; a domain or e-mail address that exists answers 409 */
        postRecords: (body: { typeKey: string; title?: string; fields?: { [key: string]: string | number | boolean | null | Array<string> | { lat: number; lng: number; address?: string; zoom?: number } }; contactPoints?: Array<{ kind: "EMAIL" | "PHONE" | "DOMAIN"; value: string; label?: string; isPrimary?: boolean }>; links?: Array<{ defKey: string; toId: string }>; ownerId?: string | null }) =>
            call<unknown>("POST", `/api/v1/crm/records`, { body }),
        /** Get a record without the fields the key owner's roles hide */
        getRecords: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/records/${encodeURIComponent(id)}`),
        /** Change a record against the version read (baseUpdatedAt); a newer version answers 409 */
        updateRecords: (id: string, body: { baseUpdatedAt: string; title?: string; fields?: { [key: string]: string | number | boolean | null | Array<string> | { lat: number; lng: number; address?: string; zoom?: number } }; contactPoints?: Array<{ kind: "EMAIL" | "PHONE" | "DOMAIN"; value: string; label?: string; isPrimary?: boolean }>; links?: Array<{ defKey: string; toId: string }>; clearLinkKeys?: Array<string>; ownerId?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/crm/records/${encodeURIComponent(id)}`, { body }),
        /** Move a record to the trash */
        removeRecords: (id: string) =>
            call<unknown>("DELETE", `/api/v1/crm/records/${encodeURIComponent(id)}`),
        /** The links of a record to projects, pages and registry objects */
        listRecordsExternalLinks: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/records/${encodeURIComponent(id)}/external-links`),
        /** Attach a project, page or registry object to a record */
        postRecordsExternalLinks: (id: string, body: { kind: "PROJECT" | "PAGE" | "REGISTRY_OBJECT"; externalId: string }) =>
            call<unknown>("POST", `/api/v1/crm/records/${encodeURIComponent(id)}/external-links`, { body }),
        /** Remove one link of a record to a project, page or registry object */
        removeRecordsExternalLinks: (id: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/crm/records/${encodeURIComponent(id)}/external-links/${encodeURIComponent(linkId)}`),
        /** A page of the files attached to a record, newest first */
        listRecordsFiles: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/records/${encodeURIComponent(id)}/files`, { query }),
        /** Attach a file (multipart field file; the type is decided by the content) */
        postRecordsFiles: (id: string) =>
            call<unknown>("POST", `/api/v1/crm/records/${encodeURIComponent(id)}/files`),
        /** The logo image of a record; supports If-None-Match */
        listRecordsLogo: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/records/${encodeURIComponent(id)}/logo`),
        /** Set the logo (multipart field file) */
        putRecordsLogo: (id: string) =>
            call<unknown>("PUT", `/api/v1/crm/records/${encodeURIComponent(id)}/logo`),
        /** Back to the automatic logo */
        removeRecordsLogo: (id: string) =>
            call<unknown>("DELETE", `/api/v1/crm/records/${encodeURIComponent(id)}/logo`),
        /** The guests that can be invited to a meeting from a record; also needs meetings:read */
        listRecordsMeetings: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/records/${encodeURIComponent(id)}/meetings`),
        /** Create a meeting from a record and attach it; also needs meetings:write */
        postRecordsMeetings: (id: string, body: { title: string; date: string; time: string; durationMinutes: number; invite: boolean; inviteeIds?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/crm/records/${encodeURIComponent(id)}/meetings`, { body }),
        /** A page of the timeline of a record, newest first */
        listRecordsTimeline: (id: string, query?: { cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/records/${encodeURIComponent(id)}/timeline`, { query }),
        /** Create a work item from an opportunity; also needs tasks:write */
        postRecordsWorkItems: (id: string, body: { projectId: string }) =>
            call<unknown>("POST", `/api/v1/crm/records/${encodeURIComponent(id)}/work-items`, { body }),
        /** The saved views the key owner may open, of one type when typeKey is given */
        listSavedViews: (query?: { typeKey?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/saved-views`, { query }),
        /** Save the filter, sort, columns and layout of a list as a view */
        postSavedViews: (body: { name: string; typeKey: string; cql?: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string>; groupBy?: string | null; layout?: "TABLE" | "BOARD"; visibility?: "PRIVATE" | "SHARED" }) =>
            call<unknown>("POST", `/api/v1/crm/saved-views`, { body }),
        /** Change a saved view of the key owner */
        updateSavedViews: (id: string, body: { name?: string; cql?: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string>; groupBy?: string | null; layout?: "TABLE" | "BOARD"; visibility?: "PRIVATE" | "SHARED" }) =>
            call<unknown>("PATCH", `/api/v1/crm/saved-views/${encodeURIComponent(id)}`, { body }),
        /** Delete a saved view of the key owner */
        removeSavedViews: (id: string) =>
            call<unknown>("DELETE", `/api/v1/crm/saved-views/${encodeURIComponent(id)}`),
        /** List the tasks of one record or the tasks assigned to the key owner */
        listTasks: (query?: { scope?: QueryValue; recordId?: QueryValue; status?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/tasks`, { query }),
        /** Create a task on one or more records */
        postTasks: (body: { id?: string; title: string; description?: string; dueDate?: string | null; status?: "TODO" | "IN_PROGRESS" | "DONE"; assigneeIds?: Array<string>; targetIds: Array<string> }) =>
            call<unknown>("POST", `/api/v1/crm/tasks`, { body }),
        /** Get a task of a record the key owner may read */
        getTasks: (id: string) =>
            call<unknown>("GET", `/api/v1/crm/tasks/${encodeURIComponent(id)}`),
        /** Change a task the key owner may change */
        updateTasks: (id: string, body: { title?: string; description?: string | null; dueDate?: string | null; status?: "TODO" | "IN_PROGRESS" | "DONE"; assigneeIds?: Array<string>; targetIds?: Array<string>; baseUpdatedAt?: string }) =>
            call<unknown>("PATCH", `/api/v1/crm/tasks/${encodeURIComponent(id)}`, { body }),
        /** Delete a task the key owner may delete */
        removeTasks: (id: string) =>
            call<unknown>("DELETE", `/api/v1/crm/tasks/${encodeURIComponent(id)}`),
        /** The deleted records of the types the key owner may delete, a page at a time */
        listTrash: (query?: { typeKey?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/crm/trash`, { query }),
        /** Take records out of the trash; an address taken meanwhile answers 409 */
        postTrashRestore: (body: { ids: Array<string> }) =>
            call<unknown>("POST", `/api/v1/crm/trash/restore`, { body }),
    };
}
