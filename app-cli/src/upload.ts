import { z } from "zod";

import type { FailureName } from "./exit-codes";

export const UPLOAD_TIMEOUT_MS = 60_000;

const uploadResponseSchema = z.object({ data: z.object({ packageId: z.string() }).loose() });

export type UploadResult = { ok: true; packageId: string } | { ok: false; failure: FailureName; detail: string };

/** Posts the zip to the admin route. The key travels only in the header and never reaches a result. */
export async function uploadPackage(options: {
    baseUrl: string;
    apiKey: string;
    zip: Uint8Array;
    install: "dev" | "none";
    fetchImpl?: typeof fetch;
}): Promise<UploadResult> {
    const { baseUrl, apiKey, zip, install, fetchImpl = fetch } = options;
    const form = new FormData();
    form.append("file", new Blob([new Uint8Array(zip)]), "package.zip");
    const query = install === "dev" ? "?install=dev" : "";
    const response = await fetchImpl(`${baseUrl}/api/v1/admin/apps/packages${query}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}` },
        body: form,
        signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
    }).catch(() => null);
    if (!response) return { ok: false, failure: "FAILURE", detail: "the instance did not answer the upload" };
    if (response.status === 401 || response.status === 403) return { ok: false, failure: "API_KEY", detail: "" };
    const parsed = uploadResponseSchema.safeParse(await response.json().catch(() => null));
    if (!response.ok || !parsed.success) {
        return { ok: false, failure: "FAILURE", detail: `the upload was refused with status ${response.status}` };
    }
    return { ok: true, packageId: parsed.data.data.packageId };
}
