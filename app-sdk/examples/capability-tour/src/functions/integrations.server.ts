import { defineServerFunction, unwrap } from "@getcollabase/app-sdk/server";

import { createIdea, listIdeaDocuments } from "./ideas-store";

type ActionArgs = { action: string; input: { title?: unknown }; run: { flowId: string; runId: string } };
type EventArgs = {
    event: {
        id: string;
        type: string;
        attempt: number;
        entity?: { type: string; id: string };
        spaceId?: string;
        payload: Record<string, unknown>;
    };
};
type WebhookArgs = { webhook: { key: string; deliveryId: string; body: string; spaceId?: string } };

/** The names `onAction`, `onEvent` and `onWebhook` are fixed: the manifest needs them when it declares the area. */
export const onAction = defineServerFunction<ActionArgs, { ideaId: string }>(async (args, ctx) => {
    const title = typeof args.input.title === "string" ? args.input.title.trim() : "";
    if (title === "") throw new Error("The title is missing.");
    const idea = await createIdea(ctx, title, { deliveryId: `action:${args.run.runId}` });
    return { ideaId: idea.id };
});

/**
 * Deliveries repeat and every try carries the same event id, so the id is the idempotency key: a second delivery finds
 * the idea it made the first time and stores nothing.
 */
export const onEvent = defineServerFunction<EventArgs, { created: boolean }>(async (args, ctx) => {
    const { event } = args;
    const known = await listIdeaDocuments(ctx, { deliveryId: event.id });
    if (known.items.length > 0) return { created: false };
    const title = typeof event.payload.title === "string" ? event.payload.title : "New bug";
    await createIdea(ctx, `Follow up: ${title}`, { deliveryId: event.id, entityId: event.entity?.id ?? "" });
    return { created: true };
});

/**
 * Takes an idea from an outside system: `{ "title": "..." }`. The delivery id makes the call idempotent, so a retry by
 * the sender stores the idea once. A body that cannot be read is answered, not thrown, or the sender would retry forever.
 */
export const onWebhook = defineServerFunction<WebhookArgs, { ok: boolean; ignored?: string }>(async (args, ctx) => {
    const { deliveryId, body } = args.webhook;
    let title = "";
    try {
        const parsed: unknown = JSON.parse(body);
        if (typeof parsed === "object" && parsed !== null && "title" in parsed && typeof parsed.title === "string")
            title = parsed.title.trim();
    } catch {
        return { ok: true, ignored: "malformed" };
    }
    if (title === "") return { ok: true, ignored: "no-title" };
    const known = unwrap(
        await ctx.platform.collections.list("ideas", { filter: JSON.stringify({ deliveryId }), limit: 1 }),
    );
    if (known.items.length > 0) return { ok: true, ignored: "duplicate" };
    await createIdea(ctx, title, { deliveryId });
    return { ok: true };
});
