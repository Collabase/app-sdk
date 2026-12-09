// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `comments` area of `/api/v1`. */
export function createCommentsClient(call: ApiCall) {
    return {
        /** List comments */
        listTasksComments: (taskId: string, query?: { cursor?: QueryValue; take?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments`, { query }),
        /** Add a comment */
        postTasksComments: (taskId: string, body: { body: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments`, { body }),
        /** Replace the text of a comment */
        updateTasksComments: (taskId: string, commentId: string, body: { body: string }) =>
            call<unknown>("PATCH", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}`, { body }),
        /** Delete a comment */
        removeTasksComments: (taskId: string, commentId: string) =>
            call<unknown>("DELETE", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}`),
        /** Toggle the like on a comment */
        postTasksCommentsLike: (taskId: string, commentId: string) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}/like`),
        /** Toggle an emoji reaction on a comment */
        postTasksCommentsReactions: (taskId: string, commentId: string, body: { emoji: string }) =>
            call<unknown>("POST", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}/reactions`, { body }),
        /** Withdraw a comment from the portal */
        updateTasksCommentsVisibility: (taskId: string, commentId: string, body: { publicInPortal: false }) =>
            call<unknown>("PATCH", `/api/v1/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}/visibility`, { body }),
    };
}
