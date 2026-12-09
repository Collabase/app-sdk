import {
    jsonArgsSchema,
    type AppRequest,
    type BridgeErrorCode,
    type HostToAppMessage,
} from "@getcollabase/app-contract";

type ResponseMessage = Extract<HostToAppMessage, { type: "response" }>;
type InvokeRequest = Extract<AppRequest, { method: "invoke" }>;
type Outcome = { ok: true; value: unknown } | { ok: false; error: AppInvokeError };

export class AppInvokeError extends Error {
    readonly code: BridgeErrorCode;

    constructor(code: BridgeErrorCode, message?: string) {
        super(message ?? code);
        this.name = "AppInvokeError";
        this.code = code;
    }
}

const pending = new Map<string, (outcome: Outcome) => void>();
let activePort: MessagePort | null = null;
let requestCounter = 0;

/** Binds the port requests travel over; `null` unbinds it and fails every request still waiting. */
export function bindPort(port: MessagePort | null): void {
    activePort = port;
    if (port !== null) return;
    for (const settle of pending.values()) settle({ ok: false, error: new AppInvokeError("UNAVAILABLE") });
    pending.clear();
}

/** Settles the request with the same id; a response nobody waits for is ignored. */
export function settleResponse(message: ResponseMessage): void {
    const settle = pending.get(message.id);
    if (!settle) return;
    pending.delete(message.id);
    if (message.ok) settle({ ok: true, value: message.value });
    else settle({ ok: false, error: new AppInvokeError(message.code, message.message) });
}

/** Sends a request over the bound port and waits for its response. */
export function sendRequest(request: (id: string) => AppRequest): Promise<unknown> {
    const port = activePort;
    if (port === null) return Promise.reject(new AppInvokeError("UNAVAILABLE", "The page is not connected."));
    requestCounter += 1;
    const id = String(requestCounter);
    return new Promise<unknown>((resolve, reject) => {
        pending.set(id, (outcome) => (outcome.ok ? resolve(outcome.value) : reject(outcome.error)));
        port.postMessage(request(id));
    });
}

export function invoke(fn: string, args?: unknown): Promise<unknown>;
export function invoke<R>(fn: string, args: unknown, schema: { parse: (value: unknown) => R }): Promise<R>;
export async function invoke(
    fn: string,
    args?: unknown,
    schema?: { parse: (value: unknown) => unknown },
): Promise<unknown> {
    const params: InvokeRequest["params"] = { fn, args: jsonArgsSchema.parse(args ?? null) };
    const value = await sendRequest((id): AppRequest => ({ type: "request", id, method: "invoke", params }));
    return schema ? schema.parse(value) : value;
}
