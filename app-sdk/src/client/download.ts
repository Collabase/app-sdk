import { failure } from "./http";
import type { Transport } from "./http";
import type { AppClientResult, DownloadedFile, DownloadOptions } from "./types";

const CONTENT_RANGE = /^bytes \d+-\d+\/(\d+)$/;
const ETAG_QUOTES = /^(?:W\/)?"?|"$/g;

export async function downloadFile(
    transport: Transport,
    fileId: string,
    options: DownloadOptions = {},
): Promise<AppClientResult<DownloadedFile>> {
    const headers: Record<string, string> = {};
    const { range } = options;
    if (range) headers.Range = `bytes=${range.start}-${range.end ?? ""}`;
    const result = await transport.send({
        method: "GET",
        path: `/files/${encodeURIComponent(fileId)}/content`,
        headers,
        signal: options.signal,
    });
    if (!result.ok) return result;
    const { value: response } = result;
    const partial = response.status === 206;
    const sizeText = partial
        ? CONTENT_RANGE.exec(response.headers.get("content-range") ?? "")?.[1]
        : response.headers.get("content-length");
    const size = Number(sizeText);
    if (!response.body || sizeText === undefined || sizeText === null || !Number.isFinite(size)) {
        return failure(response.status, "INVALID_RESPONSE", "The answer has no body or no size.");
    }
    const digest = (response.headers.get("etag") ?? "").replace(ETAG_QUOTES, "");
    return { ok: true, value: { stream: response.body, size, digest, partial } };
}
