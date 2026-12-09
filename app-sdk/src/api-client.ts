import type {
    ApiMethod,
    ApiPath,
    ApiRequester,
    ApiRequestInit,
    Envelope,
    JsonValue,
    PlatformReply,
} from "./server-context";

/** A platform or API call that answered with an error status or an error body. */
export class AppCallError extends Error {
    readonly status: number;
    readonly code: string;

    constructor(status: number, code: string, message: string) {
        super(message);
        this.name = "AppCallError";
        this.status = status;
        this.code = code;
    }
}

function failureOf(reply: PlatformReply<unknown>): AppCallError {
    const body = reply.body;
    const error = typeof body === "object" && body !== null && "error" in body ? body.error : null;
    const code = typeof error === "object" && error !== null && "code" in error ? error.code : null;
    const message = typeof error === "object" && error !== null && "message" in error ? error.message : null;
    return new AppCallError(
        reply.status,
        typeof code === "string" ? code : "REQUEST_FAILED",
        typeof message === "string" ? message : `The call failed with status ${reply.status}.`,
    );
}

/** Returns the `data` of a successful reply and throws an `AppCallError` for any other one. */
export function unwrap<T>(reply: PlatformReply<Envelope<T>>): T {
    const { body } = reply;
    const ok = reply.status >= 200 && reply.status < 300;
    if (ok && typeof body === "object" && body !== null && "data" in body) return body.data;
    throw failureOf(reply);
}

export type ApiClient = {
    get<T = unknown>(path: ApiPath, query?: ApiRequestInit["query"]): Promise<T>;
    post<T = unknown>(path: ApiPath, body: JsonValue): Promise<T>;
    patch<T = unknown>(path: ApiPath, body: JsonValue): Promise<T>;
    delete<T = unknown>(path: ApiPath): Promise<T>;
};

/**
 * A thin client over `ctx.api` that unwraps the `{ data }` envelope. The path type allows only areas an app can
 * declare; the build still checks that each area is declared in the permissions.
 */
export function createApiClient(ctx: { api: ApiRequester }): ApiClient {
    const call = async <T>(method: ApiMethod, path: ApiPath, init?: ApiRequestInit): Promise<T> =>
        unwrap(await ctx.api.request<T>(method, path, init));
    return {
        get: (path, query) => call("GET", path, query ? { query } : undefined),
        post: (path, body) => call("POST", path, { body }),
        patch: (path, body) => call("PATCH", path, { body }),
        delete: (path) => call("DELETE", path),
    };
}
