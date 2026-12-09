import { join } from "node:path";

import { z } from "zod";

export const AI_MOCK_FILE = ".collabase/ai-mock.json";

const CHARS_PER_TOKEN = 4;

const errorCode = z.enum([
    "AI_UNAVAILABLE",
    "AI_NOT_ALLOWED",
    "AI_BACKGROUND_NOT_ALLOWED",
    "AI_APP_QUOTA_EXCEEDED",
    "AI_BUDGET_EXCEEDED",
    "AI_PROVIDER_ERROR",
]);

const ERROR_STATUS = {
    AI_UNAVAILABLE: 403,
    AI_NOT_ALLOWED: 403,
    AI_BACKGROUND_NOT_ALLOWED: 403,
    AI_APP_QUOTA_EXCEEDED: 429,
    AI_BUDGET_EXCEEDED: 429,
    AI_PROVIDER_ERROR: 500,
} as const satisfies Record<z.infer<typeof errorCode>, number>;

const answerSchema = z.union([
    z.strictObject({ match: z.string().min(1).optional(), text: z.string() }),
    z.strictObject({ match: z.string().min(1).optional(), error: errorCode }),
    z.strictObject({ match: z.string().min(1).optional(), object: z.json() }),
    z.strictObject({ match: z.string().min(1).optional(), invalidOutput: z.literal(true) }),
]);

/** `.collabase/ai-mock.json`: the first reply whose `match` occurs in the prompt wins, `default` answers the rest. */
const mockSchema = z.strictObject({
    default: z.string().default("Mock answer from .collabase/ai-mock.json"),
    replies: z.array(answerSchema).max(100).default([]),
});

export type AiMock = z.infer<typeof mockSchema>;

export type AiMockReply = { status: number; body: unknown };

export type AiMockLoad = { ok: true; mock: AiMock } | { ok: false; detail: string };

/** Parses the text of the mock file; an empty file is the default mock. */
export function parseAiMock(text: string): AiMockLoad {
    let raw: unknown;
    try {
        raw = text.trim() === "" ? {} : JSON.parse(text);
    } catch {
        return { ok: false, detail: `${AI_MOCK_FILE} is not valid JSON.` };
    }
    const parsed = mockSchema.safeParse(raw);
    return parsed.success
        ? { ok: true, mock: parsed.data }
        : { ok: false, detail: `${AI_MOCK_FILE}: ${parsed.error.issues[0]?.message ?? "invalid"}` };
}

/** Reads the mock of a project; a missing file is not an error and gives null. */
export async function loadAiMock(
    dir: string,
    readText: (path: string) => Promise<string | null>,
): Promise<AiMockLoad | null> {
    const text = await readText(join(dir, AI_MOCK_FILE));
    return text === null ? null : parseAiMock(text);
}

function tokens(text: string): number {
    return Math.ceil(text.length / CHARS_PER_TOKEN);
}

/**
 * Answers a `generate` call like the host does, without a provider: the same envelope, the same
 * error codes and statuses. The prompt picks the reply; no input leaves the machine. A call with a
 * `schema` is answered with the `object` of the reply, `invalid_output` for `invalidOutput` and for a
 * reply that holds no object; the mock does not check the object against the schema.
 */
export function mockGenerate(mock: AiMock, input: { prompt: string; schema?: unknown }): AiMockReply {
    const prompt = input.prompt.toLowerCase();
    const hit = mock.replies.find((reply) => reply.match === undefined || prompt.includes(reply.match.toLowerCase()));
    if (hit && "error" in hit) {
        return { status: ERROR_STATUS[hit.error], body: { error: { code: hit.error, message: "Mocked refusal" } } };
    }
    if (input.schema !== undefined) return mockObject(hit, tokens(input.prompt));
    const text = hit && "text" in hit ? hit.text : mock.default;
    const usage = { inputTokens: tokens(input.prompt), outputTokens: tokens(text) };
    return { status: 200, body: { data: { status: "ok", text, usage } } };
}

function mockObject(hit: z.infer<typeof answerSchema> | undefined, inputTokens: number): AiMockReply {
    if (hit === undefined || !("object" in hit)) {
        return { status: 200, body: { data: { status: "invalid_output", usage: { inputTokens, outputTokens: 0 } } } };
    }
    const usage = { inputTokens, outputTokens: tokens(JSON.stringify(hit.object)) };
    return { status: 200, body: { data: { status: "ok", object: hit.object, usage } } };
}
