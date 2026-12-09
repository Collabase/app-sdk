// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `attachments` area of `/api/v1`. */
export function createAttachmentsClient(call: ApiCall) {
    return {
        /** List the files of one page or work item (spaceId and exactly one of pageId, taskId), with a cursor */
        list: (query?: { cursor?: QueryValue; limit?: QueryValue; spaceId?: QueryValue; pageId?: QueryValue; taskId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/attachments`, { query }),
        /** Upload a file (multipart: file, spaceId and at most one of pageId, taskId) */
        create: () =>
            call<unknown>("POST", `/api/v1/attachments`),
        /** Download the file, or its description with ?meta=true; ?download=true forces a download */
        get: (id: string) =>
            call<unknown>("GET", `/api/v1/attachments/${encodeURIComponent(id)}`),
        /** Delete a file */
        remove: (id: string) =>
            call<unknown>("DELETE", `/api/v1/attachments/${encodeURIComponent(id)}`),
        /** An Office file rendered as PDF */
        listPreview: (id: string) =>
            call<unknown>("GET", `/api/v1/attachments/${encodeURIComponent(id)}/preview`),
        /** The text of a PDF or Word file, at most 1 MB (truncated says if it was cut) */
        listText: (id: string) =>
            call<unknown>("GET", `/api/v1/attachments/${encodeURIComponent(id)}/text`),
        /** File an attachment into a folder or back to the top level */
        updateDocumentsAttachmentsFolder: (attachmentId: string, body: { folderId: string | null }) =>
            call<unknown>("PATCH", `/api/v1/documents/attachments/${encodeURIComponent(attachmentId)}/folder`, { body }),
        /** Rename a folder or move it */
        updateDocumentsFolders: (folderId: string, body: { name: string } | { parentId: string | null }) =>
            call<unknown>("PATCH", `/api/v1/documents/folders/${encodeURIComponent(folderId)}`, { body }),
        /** Delete a folder */
        removeDocumentsFolders: (folderId: string) =>
            call<unknown>("DELETE", `/api/v1/documents/folders/${encodeURIComponent(folderId)}`),
        /** The spaces whose files the key's owner may browse */
        listDocumentsSpaces: () =>
            call<unknown>("GET", `/api/v1/documents/spaces`),
        /** One page of the files at a location (kind page, task or unlinked), with a cursor */
        listDocumentsSpacesAttachments: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/documents/spaces/${encodeURIComponent(spaceId)}/attachments`),
        /** Pages and work items of a space that hold files, with counts */
        listDocumentsSpacesDrilldown: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/documents/spaces/${encodeURIComponent(spaceId)}/drilldown`),
        /** One level of folders and files */
        listDocumentsSpacesFolders: (spaceId: string, query?: { folder?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/documents/spaces/${encodeURIComponent(spaceId)}/folders`, { query }),
        /** Create a folder */
        postDocumentsSpacesFolders: (spaceId: string, body: { name: string; parentId: string | null }) =>
            call<unknown>("POST", `/api/v1/documents/spaces/${encodeURIComponent(spaceId)}/folders`, { body }),
        /** Upload an attachment (multipart field file) */
        postTasksAttachments: (taskId: string) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/attachments`),
        /** Store a PNG, JPEG, GIF or WebP image that belongs to no page or work item (multipart: file); any other file is an attachment */
        postUpload: () =>
            call<unknown>("POST", `/api/v1/upload`),
        /** An image stored by POST /api/v1/upload, by the file name of the returned address */
        getUploads: (filename: string) =>
            call<unknown>("GET", `/api/v1/uploads/${encodeURIComponent(filename)}`),
    };
}
