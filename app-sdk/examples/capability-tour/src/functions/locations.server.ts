import { createApiClients, defineMenuItem, unwrap } from "@getcollabase/app-sdk/server";

import { createIdea, titleOf } from "./ideas-store";

/** The `task.menu` entry: reads the work item with the rights of the person and keeps a note on it for the app. */
export const promoteToIdea = defineMenuItem(async (args, ctx) => {
    const api = createApiClients(ctx);
    const title = titleOf(await api.tasks.get(args.entity.id)) || "Untitled";
    const idea = await createIdea(ctx, title, { entityId: args.entity.id });
    unwrap(await ctx.platform.entityProperties.put("TASK", args.entity.id, "ideaId", idea.id));
    return { message: `Idea created: ${title}` };
});

/** The `page.bar` button: a menu function may open a page of the app for the same object. */
export const ideaFromPage = defineMenuItem(async (args, ctx) => {
    const title = titleOf(await createApiClients(ctx).docs.getPages(args.entity.id)) || "Untitled";
    await createIdea(ctx, title, { entityId: args.entity.id });
    return { navigate: { pageKey: "ideas" } };
});
