import { z } from "zod";

export const AI_SOURCES_MAX_ITEMS = 20;
export const AI_CHAIN_MAX_STEPS = 30;
export const AI_SUGGESTION_MAX_ITEMS = 10;
export const AI_SUGGESTION_MAX_LENGTH = 200;
export const AI_MARK_KINDS = ["sign", "chip", "status"] as const;
export const AI_STEP_STATUSES = ["complete", "active", "pending"] as const;
export const AI_MESSAGE_ROLES = ["user", "assistant"] as const;

/** Where an AI answer comes from; the host links `href` only when it passes the guard of the window. */
export const aiSourceSchema = z.strictObject({
    title: z.string().min(1).max(200),
    href: z.string().min(1).max(2048).optional(),
    snippet: z.string().min(1).max(500).optional(),
});

const modelName = z.string().min(1).max(100);

/** Display of AI results: sources, reasoning, the AI mark and an answer. The elements read only; they never call a model. */
export const AI_ELEMENTS = {
    Sources: {
        props: z.strictObject({ items: z.array(aiSourceSchema).min(1).max(AI_SOURCES_MAX_ITEMS) }),
        events: ["open"],
    },
    InlineCitation: {
        props: z.strictObject({ index: z.number().int().min(1).max(999), source: aiSourceSchema }),
        events: [],
    },
    Reasoning: {
        props: z.strictObject({
            text: z.string().max(20000),
            streaming: z.boolean().optional(),
            defaultOpen: z.boolean().optional(),
        }),
        events: [],
    },
    ChainOfThought: {
        props: z.strictObject({
            steps: z
                .array(
                    z.strictObject({
                        label: z.string().min(1).max(200),
                        status: z.enum(AI_STEP_STATUSES),
                        detail: z.string().min(1).max(500).optional(),
                    }),
                )
                .min(1)
                .max(AI_CHAIN_MAX_STEPS),
        }),
        events: [],
    },
    AiMark: {
        props: z.strictObject({ kind: z.enum(AI_MARK_KINDS), model: modelName.optional() }),
        events: [],
    },
    Suggestion: {
        props: z.strictObject({
            items: z.array(z.string().min(1).max(AI_SUGGESTION_MAX_LENGTH)).min(1).max(AI_SUGGESTION_MAX_ITEMS),
        }),
        events: ["select"],
    },
    Message: {
        props: z.strictObject({ role: z.enum(AI_MESSAGE_ROLES), text: z.string().max(65536) }),
        events: [],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const AI_EVENT_DETAILS = {
    Sources: {
        open: z
            .number()
            .int()
            .min(0)
            .max(AI_SOURCES_MAX_ITEMS - 1),
    },
    Suggestion: { select: z.string().min(1).max(AI_SUGGESTION_MAX_LENGTH) },
} as const;
