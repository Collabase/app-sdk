import { z } from "zod";

export const APP_LOCALES = ["en", "de", "fr", "it", "gsw"] as const;

export const appContextSchema = z.strictObject({
    locale: z.enum(APP_LOCALES),
    theme: z.string().max(40),
    dark: z.boolean(),
    entry: z.strictObject({
        kind: z.literal("page"),
        pageKey: z.string(),
        path: z.string(),
        /** The settings of a placed gadget; the window of any other entry has none. */
        config: z.record(z.string(), z.unknown()).optional(),
    }),
    objectIds: z.strictObject({
        spaceId: z.string().optional(),
        projectId: z.string().optional(),
        taskId: z.string().optional(),
        pageId: z.string().optional(),
        registryObjectId: z.string().optional(),
    }),
});

export type AppContext = z.infer<typeof appContextSchema>;
