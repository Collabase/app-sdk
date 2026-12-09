import type { AppClientError, AppClientOptions, AppClientResult } from "./types";

const MAX_RETRY_AFTER_SECONDS = 30;
const DEFAULT_RETRY_AFTER_SECONDS = 1;
const MAX_RATE_LIMIT_RETRIES = 3;
const MS_PER_SECOND = 1000;

export interface RequestInput {
    method: "GET" | "POST" | "PUT" | "DELETE";
    path: string;
    headers?: Record<string, string>;
    body?: BodyInit;
    signal?: AbortSignal;
    requireSession?: boolean;
}

export interface Transport {
    /** Sends the request and returns the raw response; every failure is an `AppClientError`. */
    send(input: RequestInput): Promise<AppClientResult<Response>>;
    /** Sends the request and reads `{ data }` of a successful answer. */
    json<T>(input: RequestInput): Promise<AppClientResult<T>>;
    setSession(sessionId: string | null): void;
}

export function failure(status: number, code: string, message: string): { ok: false; error: AppClientError } {
    return { ok: false, error: { status, code, message } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

async function toError(response: Response): Promise<AppClientError> {
    const payload: unknown = await response.json().catch(() => null);
    const inner = isRecord(payload) ? payload.error : null;
    const code = isRecord(inner) && typeof inner.code === "string" ? inner.code : "UNKNOWN_ERROR";
    const message = isRecord(inner) && typeof inner.message === "string" ? inner.message : response.statusText;
    const error: AppClientError = { status: response.status, code, message };
    const retryAfter = Number(response.headers.get("retry-after"));
    if (Number.isFinite(retryAfter) && response.headers.has("retry-after")) error.retryAfterSeconds = retryAfter;
    return error;
}

function wait(seconds: number, signal?: AbortSignal): Promise<boolean> {
    return new Promise((resolve) => {
        if (signal?.aborted) return resolve(false);
        const onAbort = (): void => {
            clearTimeout(timer);
            resolve(false);
        };
        const timer = setTimeout(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve(true);
        }, seconds * MS_PER_SECOND);
        signal?.addEventListener("abort", onAbort, { once: true });
    });
}

export function createTransport(options: AppClientOptions): Transport {
    const doFetch = options.fetch ?? fetch;
    const root = `${options.baseUrl.replace(/\/+$/, "")}/api/app-clients/${encodeURIComponent(options.appId)}`;
    let sessionId: string | null = null;

    async function attempt(input: RequestInput, forceRefresh: boolean): Promise<AppClientResult<Response>> {
        const token = await options.getAccessToken({ forceRefresh });
        const headers: Record<string, string> = { ...input.headers, Authorization: `Bearer ${token}` };
        if (sessionId) headers["X-Client-Session"] = sessionId;
        try {
            const response = await doFetch(`${root}${input.path}`, {
                method: input.method,
                headers,
                body: input.body,
                signal: input.signal,
            });
            if (response.ok) return { ok: true, value: response };
            return { ok: false, error: await toError(response) };
        } catch (cause) {
            if (input.signal?.aborted) return failure(0, "ABORTED", "The request was aborted.");
            const message = cause instanceof Error ? cause.message : "The request failed.";
            return failure(0, "NETWORK_ERROR", message);
        }
    }

    async function send(input: RequestInput): Promise<AppClientResult<Response>> {
        if (input.requireSession !== false && !sessionId) {
            return failure(0, "NO_SESSION", "Open or set a session before this call.");
        }
        let refreshed = false;
        let rateLimited = 0;
        for (;;) {
            let result = await attempt(input, false);
            if (!result.ok && result.error.status === 401 && result.error.code === "invalid_token" && !refreshed) {
                refreshed = true;
                result = await attempt(input, true);
            }
            if (result.ok || result.error.status !== 429 || rateLimited >= MAX_RATE_LIMIT_RETRIES) return result;
            rateLimited += 1;
            const seconds = Math.min(
                result.error.retryAfterSeconds ?? DEFAULT_RETRY_AFTER_SECONDS,
                MAX_RETRY_AFTER_SECONDS,
            );
            if (!(await wait(seconds, input.signal))) return failure(0, "ABORTED", "The request was aborted.");
        }
    }

    async function json<T>(input: RequestInput): Promise<AppClientResult<T>> {
        const result = await send(input);
        if (!result.ok) return result;
        const payload: { data: T } | null = await result.value.json().catch(() => null);
        if (payload === null || typeof payload !== "object" || !("data" in payload)) {
            if (input.signal?.aborted) return failure(0, "ABORTED", "The request was aborted.");
            return failure(result.value.status, "INVALID_RESPONSE", "The answer has no data.");
        }
        return { ok: true, value: payload.data };
    }

    return {
        send,
        json,
        setSession(value) {
            sessionId = value;
        },
    };
}
