// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `docs` area of `/api/v1`. */
export function createDocsClient(call: ApiCall) {
    return {
        /** List the page checklist entries assigned to the key's owner */
        listActionItems: () =>
            call<unknown>("GET", `/api/v1/action-items`),
        /** Set the status of an entry assigned to the key's owner; anyone else's entry answers 404 */
        updateActionItems: (itemId: string, body: { status: "OPEN" | "DONE" }) =>
            call<unknown>("PATCH", `/api/v1/action-items/${encodeURIComponent(itemId)}`, { body }),
        /** A page as Markdown, in the JSON envelope or with format markdown as a raw file */
        postExportMarkdown: (body: { pageId: string; format?: "json" | "markdown" }) =>
            call<unknown>("POST", `/api/v1/export/markdown`, { body }),
        /** Convert a .docx file to editor content (multipart: file, at most 10 MB) */
        postImportDocx: () =>
            call<unknown>("POST", `/api/v1/import/docx`),
        /** List the page templates, newest first, with a cursor */
        listPageTemplates: (query?: { cursor?: QueryValue; limit?: QueryValue; spaceSlug?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/page-templates`, { query }),
        /** Create a page from a template in a space */
        postPageTemplatesInstantiate: (templateId: string, body: { spaceSlug: string; title?: string; parentId?: string }) =>
            call<unknown>("POST", `/api/v1/page-templates/${encodeURIComponent(templateId)}/instantiate`, { body }),
        /** List the pages of one space the key's owner may open, newest first */
        listPages: (query?: { cursor?: QueryValue; limit?: QueryValue; spaceId?: QueryValue; parentId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages`, { query }),
        /** Create a page, folder or whiteboard (optional Idempotency-Key header) */
        postPages: (body: { spaceSlug: string; title: string; type: "STANDARD" | "BLOG" | "FOLDER" | "SCRIBBLE"; parentId?: string; content?: Array<unknown> }) =>
            call<unknown>("POST", `/api/v1/pages`, { body }),
        /** Get a page with its content */
        getPages: (id: string) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}`),
        /** Change the title and content of a page (409 if baseUpdatedAt is stale) */
        updatePages: (id: string, body: { title?: string; content?: Array<unknown>; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/pages/${encodeURIComponent(id)}`, { body }),
        /** Archive a page now, or schedule it with plannedArchiveAt */
        postPagesArchive: (id: string, body: { reason?: string | null; plannedArchiveAt?: string }) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/archive`, { body }),
        /** Copy a page as a draft next to the original */
        postPagesClone: (id: string) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/clone`),
        /** List the comment threads of a page, newest first, with a cursor */
        listPagesComments: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/comments`, { query }),
        /** Write a comment, or a reply with parentId */
        postPagesComments: (id: string, body: { content: string; parentId?: string }) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/comments`, { body }),
        /** Change a comment (its author only) */
        putPagesComments: (id: string, commentId: string, body: { content: string }) =>
            call<unknown>("PUT", `/api/v1/pages/${encodeURIComponent(id)}/comments/${encodeURIComponent(commentId)}`, { body }),
        /** Delete a comment with its replies (its author only) */
        removePagesComments: (id: string, commentId: string) =>
            call<unknown>("DELETE", `/api/v1/pages/${encodeURIComponent(id)}/comments/${encodeURIComponent(commentId)}`),
        /** Like a comment, or take the like back */
        postPagesCommentsLike: (id: string, commentId: string) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/comments/${encodeURIComponent(commentId)}/like`),
        /** Throw the unpublished draft away */
        postPagesDiscard: (id: string) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/discard`),
        /** List the inline threads of a version (published or draft), newest first, with a cursor */
        listPagesDiscussions: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue; version?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/discussions`, { query }),
        /** Start an inline thread (the caller picks the id, a repeat writes once) */
        postPagesDiscussions: (id: string, body: { id: string; content: Array<{ [key: string]: unknown }>; anchor: { blockId: string; endBlockId?: string; start: number; end: number; text: string }; version: "published" | "draft" }) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/discussions`, { body }),
        /** Resolve or reopen a thread, or move its anchor */
        updatePagesDiscussions: (id: string, threadId: string, body: { isResolved?: boolean; anchor?: { blockId: string; endBlockId?: string; start: number; end: number; text: string }; version?: "published" | "draft" }) =>
            call<unknown>("PATCH", `/api/v1/pages/${encodeURIComponent(id)}/discussions/${encodeURIComponent(threadId)}`, { body }),
        /** Edit a comment of a thread (its author only) */
        updatePagesDiscussionsComments: (id: string, threadId: string, commentId: string, body: { content: Array<{ [key: string]: unknown }> }) =>
            call<unknown>("PATCH", `/api/v1/pages/${encodeURIComponent(id)}/discussions/${encodeURIComponent(threadId)}/comments/${encodeURIComponent(commentId)}`, { body }),
        /** Delete a comment of a thread; the first one takes the thread with it */
        removePagesDiscussionsComments: (id: string, threadId: string, commentId: string) =>
            call<unknown>("DELETE", `/api/v1/pages/${encodeURIComponent(id)}/discussions/${encodeURIComponent(threadId)}/comments/${encodeURIComponent(commentId)}`),
        /** Reply to a thread */
        postPagesDiscussionsReplies: (id: string, threadId: string, body: { id?: string; content: Array<{ [key: string]: unknown }> }) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/discussions/${encodeURIComponent(threadId)}/replies`, { body }),
        /** The custom fields of the page's space with the value of this page */
        listPagesFieldValues: (id: string) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/field-values`),
        /** Set the values of named fields (at most 200, each once) */
        putPagesFieldValues: (id: string, body: { values: Array<{ fieldId: string; value: unknown }> }) =>
            call<unknown>("PUT", `/api/v1/pages/${encodeURIComponent(id)}/field-values`, { body }),
        /** List the labels on a page, newest first, with a cursor */
        listPagesLabels: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/labels`, { query }),
        /** Put a label on a page, creating it in the space when the name is new */
        postPagesLabels: (id: string, body: { name: string; color?: string }) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/labels`, { body }),
        /** Take the label named by labelId off the page */
        removePagesLabels: (id: string, query?: { labelId?: QueryValue }) =>
            call<unknown>("DELETE", `/api/v1/pages/${encodeURIComponent(id)}/labels`, { query }),
        /** Publish the draft as a new version */
        postPagesPublish: (id: string) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/publish`),
        /** Take an archived page out of the archive */
        postPagesRestore: (id: string) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/restore`),
        /** The pages directly inside a shared folder, for a guest who may read it */
        listPagesSharedChildren: (id: string) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/shared-children`),
        /** The work items linked to a page (also needs tasks:read), newest link first, with a cursor */
        listPagesTasks: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/tasks`, { query }),
        /** Link a work item to a page (also needs tasks:read); 201 for a new link, 200 when it existed */
        postPagesTasks: (id: string, body: { taskId: string }) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/tasks`, { body }),
        /** Remove the link between a page and a work item (also needs tasks:read) */
        removePagesTasks: (id: string, taskId: string) =>
            call<unknown>("DELETE", `/api/v1/pages/${encodeURIComponent(id)}/tasks/${encodeURIComponent(taskId)}`),
        /** List the published versions of a page, newest first, without bodies, with a cursor */
        listPagesVersions: (id: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/versions`, { query }),
        /** The body of one version exactly as stored */
        listPagesVersionsRaw: (id: string, versionId: string) =>
            call<unknown>("GET", `/api/v1/pages/${encodeURIComponent(id)}/versions/${encodeURIComponent(versionId)}/raw`),
        /** Put a version back as the state of the page */
        postPagesVersionsRestore: (id: string, versionId: string) =>
            call<unknown>("POST", `/api/v1/pages/${encodeURIComponent(id)}/versions/${encodeURIComponent(versionId)}/restore`),
        /** List the drafts of the key's owner, most recently changed first, with a cursor */
        listPagesDrafts: (query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/drafts`, { query }),
        /** List the pages the key's owner starred, newest first, with a cursor */
        listPagesStarred: (query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/starred`, { query }),
        /** Star or unstar a page; without starred the star toggles */
        postPagesStarred: (body: { pageId: string; starred?: boolean }) =>
            call<unknown>("POST", `/api/v1/pages/starred`, { body }),
        /** The page tree of a space as a flat list in sidebar order (at most 2000 nodes, truncated says more) */
        listPagesTree: (query?: { spaceId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/pages/tree`, { query }),
        /** The archived pages of the space; needs the archive right */
        listSpacesArchivedPages: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/archived-pages`),
        /** Pages of the space by title or description, only those the person may open */
        listSpacesPagesSearch: (spaceId: string, query?: { q?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/pages/search`, { query }),
        /** The pages shared with the guest behind the key; anyone else gets 404 */
        listSpacesSharedPages: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/shared-pages`),
    };
}
