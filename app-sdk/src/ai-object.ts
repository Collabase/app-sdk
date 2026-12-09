import { z } from "zod";

import { type AiApi, type AiFailure, type AiGenerateInput, type AiUsage, aiFailure, isRecord } from "./ai";
import type { JsonValue, PlatformReply } from "./server-context";

/**
 * The answer of a call with a `schema` as a value. `ok` carries an object the host has checked against
 * your schema; `invalid_output` means the model's answer did not fit it and no data came back, so show
 * a fallback or try again. Refusals, rejected input and failures are the same values as for text.
 */
export type AiObjectOutcome<T = JsonValue> =
    { status: "ok"; object: T; usage: AiUsage } | { status: "invalid_output"; usage: AiUsage } | AiFailure;

function usageOf(value: unknown): AiUsage | null {
    if (!isRecord(value)) return null;
    const { inputTokens, outputTokens } = value;
    return typeof inputTokens === "number" && typeof outputTokens === "number" ? { inputTokens, outputTokens } : null;
}

/** Turns a reply of a call with a `schema` into an `AiObjectOutcome`; it never throws for an answer the host gave. */
export function aiObjectOutcome(reply: PlatformReply<unknown>): AiObjectOutcome {
    const data = isRecord(reply.body) ? reply.body.data : undefined;
    const usage = isRecord(data) ? usageOf(data.usage) : null;
    if (reply.status < 200 || reply.status >= 300 || !isRecord(data) || usage === null) return aiFailure(reply);
    if (data.status === "invalid_output") return { status: "invalid_output", usage };
    const object = data.status === "ok" ? z.json().safeParse(data.object) : null;
    return object?.success && isRecord(object.data) ? { status: "ok", object: object.data, usage } : aiFailure(reply);
}

/**
 * One model call whose answer must have the shape of `schema` (a JSON Schema with an object at the
 * root). Put Collabase content in `context`, as for text. The host checks the schema before the call
 * and the answer after it, but a valid object can still hold untrusted words: check what you store.
 */
export async function generateObject(
    ctx: { platform: { ai: AiApi } },
    input: AiGenerateInput & { schema: JsonValue },
): Promise<AiObjectOutcome> {
    return aiObjectOutcome(await ctx.platform.ai.generate(input));
}
