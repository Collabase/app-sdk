import { z } from "zod";

import { adminGet } from "./admin-get";
import type { FailureName } from "./exit-codes";

const statusResponseSchema = z.object({
    data: z.object({
        status: z.string(),
        version: z.string().optional(),
        pendingVersion: z.string().optional(),
        statusReason: z.string().optional(),
    }),
});

export type AppStatus = z.infer<typeof statusResponseSchema>["data"];
export type StatusResult = { ok: true; status: AppStatus } | { ok: false; failure: FailureName; detail: string };

export async function readStatus(options: {
    baseUrl: string;
    apiKey: string;
    appId: string;
    fetchImpl?: typeof fetch;
}): Promise<StatusResult> {
    const { baseUrl, apiKey, appId, fetchImpl } = options;
    const result = await adminGet({
        url: `${baseUrl}/api/v1/admin/apps/${encodeURIComponent(appId)}`,
        apiKey,
        schema: statusResponseSchema,
        notFound: `the app ${appId} is not installed`,
        label: "status",
        fetchImpl,
    });
    return result.ok ? { ok: true, status: result.data.data } : result;
}
