export const PART_SIZE = 8388608;

export interface PartRange {
    index: number;
    start: number;
    end: number;
}

/** Ranges are half open: the part holds the bytes from `start` up to, not including, `end`. */
export function splitIntoParts(size: number, partSize: number): PartRange[] {
    const count = Math.ceil(size / partSize);
    return Array.from({ length: count }, (_, index) => ({
        index,
        start: index * partSize,
        end: Math.min(size, (index + 1) * partSize),
    }));
}

export async function hashPart(bytes: Uint8Array): Promise<Uint8Array> {
    const copy = new Uint8Array(bytes);
    return new Uint8Array(await crypto.subtle.digest("SHA-256", copy));
}

export function toHex(bytes: Uint8Array): string {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** The digest runs over the raw 32 bytes of each part hash, not over their hex form. */
export async function computeDigest(partHashes: Uint8Array[]): Promise<string> {
    const joined = new Uint8Array(partHashes.reduce((sum, hash) => sum + hash.length, 0));
    partHashes.reduce((offset, hash) => {
        joined.set(hash, offset);
        return offset + hash.length;
    }, 0);
    return toHex(await hashPart(joined));
}
