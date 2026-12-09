import type { Transport } from "./http";
import type { AppClientResult, CallOptions } from "./types";

/** `null` is the answer of an endpoint whose wait ran out; the caller asks again. */
export function callEndpoint<T>(
    transport: Transport,
    endpoint: string,
    body: unknown,
    options: CallOptions = {},
): Promise<AppClientResult<T | null>> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (options.idempotencyKey) headers["Idempotency-Key"] = options.idempotencyKey;
    return transport.json<T | null>({
        method: "POST",
        path: `/call/${encodeURIComponent(endpoint)}`,
        headers,
        body: JSON.stringify(body ?? {}),
        signal: options.signal,
    });
}
