import { z } from "zod";

import { adminGet } from "./admin-get";
import type { FailureName } from "./exit-codes";

const logItemSchema = z.object({
    createdAt: z.string(),
    kind: z.string(),
    handler: z.string(),
    outcome: z.string(),
    errorCode: z.string().nullish(),
    message: z.string().nullish(),
    durationMs: z.number(),
});

const logsResponseSchema = z.object({
    data: z.object({ items: z.array(logItemSchema), nextCursor: z.string().nullish() }),
});

export type LogItem = z.infer<typeof logItemSchema>;
export type LogsResult =
    { ok: true; items: LogItem[]; nextCursor: string | null } | { ok: false; failure: FailureName; detail: string };

export function formatLogLine(item: LogItem): string {
    const parts = [item.createdAt, item.kind, item.handler, item.outcome, item.errorCode, `${item.durationMs}ms`];
    return [...parts, item.message].filter((part): part is string => Boolean(part)).join(" ");
}

/** Reads one page of the run log of an app (API-27), newest first. */
export async function readLogs(options: {
    baseUrl: string;
    apiKey: string;
    appId: string;
    limit: number;
    kind?: string;
    cursor?: string;
    fetchImpl?: typeof fetch;
}): Promise<LogsResult> {
    const { baseUrl, apiKey, appId, limit, kind, cursor, fetchImpl } = options;
    const query = new URLSearchParams({ limit: String(limit) });
    if (kind) query.set("kind", kind);
    if (cursor) query.set("cursor", cursor);
    const result = await adminGet({
        url: `${baseUrl}/api/v1/admin/apps/${encodeURIComponent(appId)}/logs?${query.toString()}`,
        apiKey,
        schema: logsResponseSchema,
        notFound: `the app ${appId} is not installed`,
        label: "logs",
        fetchImpl,
    });
    if (!result.ok) return result;
    return { ok: true, items: result.data.data.items, nextCursor: result.data.data.nextCursor ?? null };
}
