import { unwrap, type AppDocument, type DocumentData, type ServerContext } from "@getcollabase/app-sdk/server";

export const IDEAS = "ideas";
export const STATUS = { OPEN: "open", DONE: "done" } as const;
export const PAGE_SIZE = 50;

export type Idea = { id: string; title: string; status: string; votes: number; ownerId: string; entityId: string };

function text(value: unknown): string {
    return typeof value === "string" ? value : "";
}

export function toIdea(document: AppDocument): Idea {
    const { data } = document;
    return {
        id: document.id,
        title: text(data.title),
        status: text(data.status) || STATUS.OPEN,
        votes: typeof data.votes === "number" ? data.votes : 0,
        ownerId: text(data.ownerId),
        entityId: text(data.entityId),
    };
}

/** The title of an object an `api` client returned; the clients answer `unknown`, so read it defensively. */
export function titleOf(value: unknown): string {
    if (typeof value !== "object" || value === null || !("title" in value)) return "";
    return text(value.title);
}

/** The id of a created object the same way. */
export function idOf(value: unknown): string {
    if (typeof value !== "object" || value === null || !("id" in value)) return "";
    return text(value.id);
}

export async function createIdea(ctx: ServerContext, title: string, extra: DocumentData = {}): Promise<AppDocument> {
    const data: DocumentData = { title, body: "", status: STATUS.OPEN, votes: 0, ownerId: ctx.userId, ...extra };
    return unwrap(await ctx.platform.collections.create(IDEAS, data));
}

/** The vote threshold of the global settings; the schema default applies until an admin changes it. */
export async function voteThreshold(ctx: ServerContext): Promise<number> {
    const { values } = unwrap(await ctx.platform.settings.get());
    return typeof values.voteThreshold === "number" ? values.voteThreshold : 3;
}

/** Equality filters work on indexed fields only, so every field used here is declared with `indexed`. */
export async function listIdeaDocuments(
    ctx: ServerContext,
    filter: Record<string, string>,
    options: { limit?: number; cursor?: string } = {},
) {
    return unwrap(
        await ctx.platform.collections.list(IDEAS, {
            filter: JSON.stringify(filter),
            orderBy: "votes:desc",
            limit: options.limit ?? PAGE_SIZE,
            ...(options.cursor ? { cursor: options.cursor } : {}),
        }),
    );
}
