import type { Envelope, PlatformReply } from "./server-context";

/**
 * The answer of an audit, notify or entity property call as a value: a capability the manifest did not
 * declare is `capability_missing`, a refused input is `invalid`, a full rate window is `rate_limited`,
 * anything else unexpected is `failed` with the status.
 */
export type PlatformOutcome<T> =
    | { status: "ok"; value: T }
    | { status: "capability_missing" }
    | { status: "invalid"; code: string }
    | { status: "rate_limited" }
    | { status: "failed"; httpStatus: number; code: string };

function codeOf(body: unknown): string {
    if (typeof body !== "object" || body === null || !("error" in body)) return "REQUEST_FAILED";
    const { error } = body;
    return typeof error === "object" && error !== null && "code" in error && typeof error.code === "string"
        ? error.code
        : "REQUEST_FAILED";
}

/** Turns a reply of the platform into a `PlatformOutcome`; it never throws for an answer the host gave. */
export function platformOutcome<T>(reply: PlatformReply<Envelope<T>>): PlatformOutcome<T> {
    const { status, body } = reply;
    if (status >= 200 && status < 300 && typeof body === "object" && body !== null && "data" in body)
        return { status: "ok", value: body.data };
    const code = codeOf(body);
    if (status === 403 && code === "CAPABILITY_MISSING") return { status: "capability_missing" };
    if (status === 422) return { status: "invalid", code };
    if (status === 429) return { status: "rate_limited" };
    return { status: "failed", httpStatus: status, code };
}
