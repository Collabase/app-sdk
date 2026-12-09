// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall } from "./call";

/** The `blog` area of `/api/v1`. */
export function createBlogClient(call: ApiCall) {
    return {
        /** Whether the person behind the key follows the blog of the space */
        listSpacesSubscribe: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/subscribe`),
        /** Follow the blog of the space; repeating it changes nothing */
        postSpacesSubscribe: (spaceId: string) =>
            call<unknown>("POST", `/api/v1/spaces/${encodeURIComponent(spaceId)}/subscribe`),
        /** Stop following the blog of the space */
        removeSpacesSubscribe: (spaceId: string) =>
            call<unknown>("DELETE", `/api/v1/spaces/${encodeURIComponent(spaceId)}/subscribe`),
    };
}
