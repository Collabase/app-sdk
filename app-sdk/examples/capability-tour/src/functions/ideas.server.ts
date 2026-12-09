import {
    aiGenerate,
    createApiClients,
    defineServerFunction,
    searchAggregate,
    searchQuery,
    unwrap,
    withCollabaseContext,
} from "@getcollabase/app-sdk/server";

import { announcePopular } from "./platform-effects";
import {
    createIdea,
    idOf,
    listIdeaDocuments,
    PAGE_SIZE,
    STATUS,
    toIdea,
    voteThreshold,
    type Idea,
} from "./ideas-store";

type ListArgs = { cursor?: string | null; limit?: number; status?: string; entityId?: string };

/**
 * The data source of the RecordTable and the List of the pages: the host calls it with `{ ...args, cursor, limit }`
 * and expects `{ rows, nextCursor }` with at most `limit` plain JSON rows.
 */
export const listIdeas = defineServerFunction<ListArgs, { rows: Idea[]; nextCursor: string | null }>(
    async (args, ctx) => {
        const filter = {
            ...(args.status ? { status: args.status } : {}),
            ...(args.entityId ? { entityId: args.entityId } : {}),
        };
        const page = await listIdeaDocuments(ctx, filter, {
            limit: Math.min(args.limit ?? PAGE_SIZE, PAGE_SIZE),
            ...(args.cursor ? { cursor: args.cursor } : {}),
        });
        return { rows: page.items.map(toIdea), nextCursor: page.nextCursor };
    },
);

export const addIdea = defineServerFunction<{ title: string; entityId?: string }, { id: string }>(async (args, ctx) => {
    const title = args.title.trim();
    if (title === "") throw new Error("The title is missing.");
    const created = await createIdea(ctx, title, args.entityId ? { entityId: args.entityId } : {});
    return { id: created.id };
});

/**
 * Counts one vote. The patch carries `expectedUpdatedAt`, so two people voting at once cannot overwrite each other:
 * the second write is refused and the person votes again.
 */
export const voteIdea = defineServerFunction<{ id: string }, { votes: number }>(async (args, ctx) => {
    const current = unwrap(await ctx.platform.collections.get("ideas", args.id));
    const idea = toIdea(current);
    const votes = idea.votes + 1;
    unwrap(await ctx.platform.collections.patch("ideas", args.id, { votes }, { expectedUpdatedAt: current.updatedAt }));
    if (votes === (await voteThreshold(ctx))) await announcePopular(ctx, { ...idea, votes });
    return { votes };
});

/** Model call: Collabase content goes into `context`, never into the prompt. */
export const summarizeIdeas = defineServerFunction<Record<string, never>, { text: string }>(async (_args, ctx) => {
    const page = await listIdeaDocuments(ctx, { status: STATUS.OPEN }, { limit: 20 });
    const outcome = await aiGenerate(
        ctx,
        withCollabaseContext(
            page.items.map((item) => ({ label: `Idea ${item.id}`, text: toIdea(item).title })),
            {
                system: "You summarize product ideas.",
                prompt: "Name the two main themes in three sentences.",
                maxTokens: 300,
            },
        ),
    );
    if (outcome.status !== "ok") return { text: "" };
    return { text: outcome.text };
});

/**
 * Search with the rights of the person. A missing scope or a query the host cannot run is a value of the outcome,
 * so the function answers an empty list instead of failing.
 */
export const openTasks = defineServerFunction<Record<string, never>, { titles: string[]; total: number }>(
    async (_args, ctx) => {
        const cqlText = 'status != "Done"';
        const [page, count] = await Promise.all([
            searchQuery(ctx, { entity: "task", cqlText, columns: ["title"], limit: 5 }),
            searchAggregate(ctx, { entity: "task", cqlText, measure: { kind: "count" } }),
        ]);
        const titles = page.status === "ok" ? page.value.items.map((row) => String(row.cells.title ?? row.id)) : [];
        return {
            titles,
            total: count.status === "ok" && typeof count.value === "number" ? count.value : titles.length,
        };
    },
);

/** Creates a work item from an idea through the typed API client; the app needs `tasks:write` for this. */
export const createTaskFor = defineServerFunction<{ ideaId: string; projectId: string }, { taskId: string }>(
    async (args, ctx) => {
        const idea = toIdea(unwrap(await ctx.platform.collections.get("ideas", args.ideaId)));
        const api = createApiClients(ctx);
        const task = await api.tasks.create({ projectId: args.projectId, title: idea.title });
        const taskId = idOf(task);
        if (taskId === "") throw new Error("The work item was not created.");
        unwrap(await ctx.platform.collections.patch("ideas", idea.id, { entityId: taskId }));
        return { taskId };
    },
);
