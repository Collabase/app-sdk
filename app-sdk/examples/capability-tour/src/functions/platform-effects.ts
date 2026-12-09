import { emitTrigger, recordAudit, sendNotification, sendSignal, unwrap } from "@getcollabase/app-sdk/server";
import type { ServerContext } from "@getcollabase/app-sdk/server";

import type { Idea } from "./ideas-store";

async function tellOwner(ctx: ServerContext): Promise<boolean> {
    const { values } = unwrap(await ctx.platform.settings.get());
    return values.tellOwner !== false;
}

/**
 * What happens when an idea reaches the vote threshold: a trigger for automations, a notification, an audit entry and
 * a signal that refreshes open windows. Each call answers a value, so one refused side effect does not undo the vote.
 */
export async function announcePopular(ctx: ServerContext, idea: Idea): Promise<void> {
    const emitted = await emitTrigger(ctx, {
        trigger: "idea-popular",
        payload: { ideaId: idea.id, title: idea.title, votes: idea.votes },
        idempotencyKey: `idea-popular:${idea.id}`,
    });
    if (emitted.status === "failed") throw new Error(`The trigger failed with ${emitted.httpStatus}.`);

    if (idea.ownerId !== "" && (await tellOwner(ctx))) {
        await sendNotification(ctx, {
            recipients: [idea.ownerId],
            title: { en: "Your idea is popular", de: "Deine Idee ist beliebt" },
            body: { en: `${idea.title} reached ${idea.votes} votes.`, de: `${idea.title} hat ${idea.votes} Stimmen.` },
            linkPath: "/apps/capability-tour/ideas",
            eventId: `idea-popular:${idea.id}`,
        });
    }
    await recordAudit(ctx, {
        action: "idea-popular",
        summary: "An idea reached the vote threshold.",
        entityRef: { type: "IDEA", id: idea.id },
        details: { votes: idea.votes },
    });
    await sendSignal(ctx, "ideas", [ctx.userId]);
}
