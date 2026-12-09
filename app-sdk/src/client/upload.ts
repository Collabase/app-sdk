import { failure } from "./http";
import type { Transport } from "./http";
import { computeDigest, hashPart, splitIntoParts, toHex } from "./parts";
import type { PartRange } from "./parts";
import type { AppClientResult, FileStatus, UploadFileInput } from "./types";

interface Prepared {
    parts: PartRange[];
    hashes: Uint8Array[];
    digest: string;
}

interface Target {
    fileId: string;
    received: ReadonlySet<number>;
}

async function prepare(data: Blob, partSize: number): Promise<Prepared> {
    const parts = splitIntoParts(data.size, partSize);
    const hashes: Uint8Array[] = [];
    for (const part of parts) {
        hashes.push(await hashPart(new Uint8Array(await data.slice(part.start, part.end).arrayBuffer())));
    }
    return { parts, hashes, digest: await computeDigest(hashes) };
}

async function resolveTarget(
    transport: Transport,
    collection: string,
    input: UploadFileInput,
    prepared: Prepared,
    partSize: number,
): Promise<AppClientResult<Target>> {
    if (input.resumeFileId) {
        const status = await transport.json<FileStatus>({
            method: "GET",
            path: `/files/${encodeURIComponent(input.resumeFileId)}`,
            signal: input.signal,
        });
        if (!status.ok) return status;
        if (status.value.partCount !== prepared.parts.length || status.value.digest !== prepared.digest) {
            return failure(0, "FILE_CHANGED", "The data no longer matches the file that is being resumed.");
        }
        return { ok: true, value: { fileId: input.resumeFileId, received: new Set(status.value.received) } };
    }
    const created = await transport.json<{ fileId: string; partSize: number }>({
        method: "POST",
        path: `/files/${encodeURIComponent(collection)}`,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: input.name,
            size: input.data.size,
            digest: prepared.digest,
            contentType: input.contentType ?? input.data.type,
            spaceId: input.spaceId,
            entityRef: input.entityRef,
            documentId: input.documentId,
        }),
        signal: input.signal,
    });
    if (!created.ok) return created;
    if (created.value.partSize !== partSize) {
        return failure(0, "PART_SIZE_MISMATCH", "The server uses another part size than the client.");
    }
    return { ok: true, value: { fileId: created.value.fileId, received: new Set() } };
}

/** An aborted upload leaves the file in the state `UPLOADING`; `resumeFileId` continues it. */
export async function uploadFile(
    transport: Transport,
    collection: string,
    input: UploadFileInput,
    partSize: number,
): Promise<AppClientResult<{ fileId: string; digest: string }>> {
    if (input.data.size === 0) return failure(0, "EMPTY_FILE", "An empty file cannot be uploaded.");
    const prepared = await prepare(input.data, partSize);
    const target = await resolveTarget(transport, collection, input, prepared, partSize);
    if (!target.ok) return target;
    const { fileId, received } = target.value;
    const total = prepared.parts.length;
    let sent = received.size;
    for (const part of prepared.parts) {
        if (received.has(part.index)) continue;
        if (input.signal?.aborted) return failure(0, "ABORTED", "The upload was aborted.");
        const stored = await transport.json<{ received: number }>({
            method: "PUT",
            path: `/files/${encodeURIComponent(fileId)}/parts/${part.index}`,
            headers: {
                "Content-Type": "application/octet-stream",
                "X-Part-Sha256": toHex(prepared.hashes[part.index] ?? new Uint8Array()),
            },
            body: input.data.slice(part.start, part.end),
            signal: input.signal,
        });
        if (!stored.ok) return stored;
        sent += 1;
        input.onProgress?.(sent, total);
    }
    const done = await transport.json<{ fileId: string }>({
        method: "POST",
        path: `/files/${encodeURIComponent(fileId)}/complete`,
        signal: input.signal,
    });
    if (!done.ok) return done;
    return { ok: true, value: { fileId, digest: prepared.digest } };
}
