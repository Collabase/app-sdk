import type {
    ApiMethod,
    ApiPath,
    ApiRequestInit,
    Envelope,
    JsonValue,
    PlatformReply,
    ApiRequester,
} from "../server-context";
import { unwrap } from "../api-client";

export type QueryValue = string | number | boolean;

/** What a generated client needs from the caller: one function that sends the request and returns the unwrapped `data`. */
export type ApiCall = <T>(
    method: ApiMethod,
    path: string,
    init?: { query?: Record<string, QueryValue | undefined>; body?: unknown },
) => Promise<T>;

export type ApiCallContext = { api: ApiRequester };

function isApiPath(path: string): path is ApiPath {
    return path.startsWith("/api/v1/");
}

function definedQuery(
    query: Record<string, QueryValue | undefined> | undefined,
): Record<string, QueryValue> | undefined {
    if (!query) return undefined;
    const entries = Object.entries(query).flatMap(([key, value]) =>
        value === undefined ? [] : [[key, value] as const],
    );
    return Object.fromEntries(entries);
}

/** Sends the calls of the generated clients through `ctx.api` and throws an `AppCallError` for any error reply. */
export function createApiCall(ctx: ApiCallContext): ApiCall {
    return async <T>(
        method: ApiMethod,
        path: string,
        init?: { query?: Record<string, QueryValue | undefined>; body?: unknown },
    ): Promise<T> => {
        if (!isApiPath(path)) throw new TypeError(`Not an /api/v1 path: ${path}`);
        const query = definedQuery(init?.query);
        const body: JsonValue | undefined =
            init && "body" in init ? JSON.parse(JSON.stringify(init.body ?? null)) : undefined;
        const request: ApiRequestInit = {};
        if (query) request.query = query;
        if (body !== undefined) request.body = body;
        const reply: PlatformReply<Envelope<T>> = await ctx.api.request<T>(method, path, request);
        return unwrap(reply);
    };
}
