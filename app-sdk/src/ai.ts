import type { Envelope, JsonValue, PlatformReply } from "./server-context";

/** A block of Collabase content for the model. The host fences it as untrusted text. */
export type AiContextBlock = { label: string; text: string };

export type AiGenerateInput = {
    /** Your own instructions. Never put content from Collabase here. */
    system?: string;
    /** Your own question. Never put content from Collabase here; use `context`. */
    prompt: string;
    /** Content from Collabase (up to 20 blocks). The host fences it, so an instruction inside it does not act as one. */
    context?: AiContextBlock[];
    /** Ids of people whose names appear in the prompt or the context; the host replaces the names by codes and restores them in the answer. */
    people?: string[];
    /** A JSON Schema for a structured answer; use `aiGenerateObject`, which checks the answer for you. */
    schema?: JsonValue;
    /** Up to 4000; the host uses 1000 when it is left out. */
    maxTokens?: number;
};

export type AiUsage = { inputTokens: number; outputTokens: number };

export type AiGenerateResult = { status: "ok"; text: string; usage: AiUsage };

/** The answer to a call with a `schema`: a checked object, or `invalid_output` when the model's answer did not fit. */
export type AiGenerateObjectResult =
    { status: "ok"; object: JsonValue; usage: AiUsage } | { status: "invalid_output"; usage: AiUsage };

/** What `ctx.platform.ai` and `ctx.ai` answer: the HTTP status and the decoded body of the host. */
export type AiApi = {
    generate(input: AiGenerateInput): Promise<PlatformReply<Envelope<AiGenerateResult | AiGenerateObjectResult>>>;
};

/** The codes of a model call the host refused or could not finish. */
export const AI_ERROR_CODES = [
    "AI_UNAVAILABLE",
    "AI_NOT_ALLOWED",
    "AI_BACKGROUND_NOT_ALLOWED",
    "AI_APP_QUOTA_EXCEEDED",
    "AI_BUDGET_EXCEEDED",
    "AI_PROVIDER_ERROR",
] as const;

export type AiErrorCode = (typeof AI_ERROR_CODES)[number];

/**
 * The answer of a model call as a value: a known refusal carries its code (and the seconds to wait when
 * the host names them), a rejected input is `invalid`, anything else unexpected is `failed`.
 */
export type AiOutcome =
    | { status: "ok"; text: string; usage: AiUsage }
    | { status: "error"; code: AiErrorCode; retryAfterSeconds?: number }
    | { status: "invalid"; code: string }
    | { status: "failed"; httpStatus: number; code: string };

export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isAiErrorCode(value: string): value is AiErrorCode {
    return AI_ERROR_CODES.some((code) => code === value);
}

function errorOf(body: unknown): { code: string; retryAfterSeconds?: number } {
    const error = isRecord(body) ? body.error : null;
    if (!isRecord(error)) return { code: "REQUEST_FAILED" };
    const code = typeof error.code === "string" ? error.code : "REQUEST_FAILED";
    const params = isRecord(error.params) ? error.params : null;
    const wait = Number(params?.retryAfterSeconds);
    return Number.isFinite(wait) && wait > 0 ? { code, retryAfterSeconds: wait } : { code };
}

function isOk(data: unknown): data is { status: "ok"; text: string; usage: AiUsage } {
    return isRecord(data) && data.status === "ok" && typeof data.text === "string" && isRecord(data.usage);
}

export type AiFailure = Exclude<AiOutcome, { status: "ok" }>;

/** The outcome of a reply that is no answer: a refusal, a rejected input or an unexpected failure. */
export function aiFailure(reply: PlatformReply<unknown>): AiFailure {
    const { status, body } = reply;
    const { code, retryAfterSeconds } = errorOf(body);
    if (isAiErrorCode(code)) return { status: "error", code, ...(retryAfterSeconds ? { retryAfterSeconds } : {}) };
    if (status === 422) return { status: "invalid", code };
    return { status: "failed", httpStatus: status, code };
}

/** Turns a reply of `ctx.platform.ai.generate` into an `AiOutcome`; it never throws for an answer the host gave. */
export function aiOutcome(reply: PlatformReply<unknown>): AiOutcome {
    const { status, body } = reply;
    const data = isRecord(body) ? body.data : undefined;
    if (status >= 200 && status < 300 && isOk(data)) return { status: "ok", text: data.text, usage: data.usage };
    return aiFailure(reply);
}

/**
 * One model call with the guardrails of the host. Put Collabase content in `context`, never in `prompt`:
 * the host fences `context` against prompt injection but cannot judge your own prompt, and it does not
 * check the answer, so treat the text like any untrusted input.
 */
export async function generate(ctx: { platform: { ai: AiApi } }, input: AiGenerateInput): Promise<AiOutcome> {
    return aiOutcome(await ctx.platform.ai.generate(input));
}

/** Turns content from Collabase into `context` blocks so it never lands in `prompt`. */
export function withCollabaseContext(
    blocks: readonly AiContextBlock[],
    input: Omit<AiGenerateInput, "context">,
): AiGenerateInput {
    return { ...input, context: blocks.map((block) => ({ label: block.label, text: block.text })) };
}
