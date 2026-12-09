import type { z } from "zod";

import type { FailureName } from "./exit-codes";

const ADMIN_TIMEOUT_MS = 15_000;

export type AdminGetResult<T> = { ok: true; data: T } | { ok: false; failure: FailureName; detail: string };

/** One authenticated GET against the admin API; the key travels only in the header and never reaches a result. */
export async function adminGet<T>(options: {
    url: string;
    apiKey: string;
    schema: z.ZodType<T>;
    notFound: string;
    label: string;
    fetchImpl?: typeof fetch;
}): Promise<AdminGetResult<T>> {
    const { url, apiKey, schema, notFound, label, fetchImpl = fetch } = options;
    const response = await fetchImpl(url, {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(ADMIN_TIMEOUT_MS),
    }).catch(() => null);
    if (!response) return { ok: false, failure: "FAILURE", detail: "the instance did not answer" };
    if (response.status === 401 || response.status === 403) return { ok: false, failure: "API_KEY", detail: "" };
    if (response.status === 404) return { ok: false, failure: "FAILURE", detail: notFound };
    const parsed = schema.safeParse(await response.json().catch(() => null));
    if (!response.ok || !parsed.success) {
        return { ok: false, failure: "FAILURE", detail: `the ${label} request failed with status ${response.status}` };
    }
    return { ok: true, data: parsed.data };
}
