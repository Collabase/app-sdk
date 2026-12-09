import type { Envelope, JsonValue, PlatformReply } from "./server-context";

export type ClientKind = "desktop" | "agent";

export type LeaseClaimInput = { documentId: string; owner: string; ttlSeconds: number };
export type LeaseClaimNextInput = { collection: string; owner: string; ttlSeconds: number };
export type LeaseHolderInput = { documentId: string; owner: string; epoch: number };
export type LeaseExtendInput = LeaseHolderInput & { ttlSeconds: number };
export type LeaseCompleteInput = LeaseHolderInput & { patch?: Record<string, JsonValue> };

/** `ctx.platform.leases`: a time-limited claim on one document, so one agent works on it at a time. */
export type LeasesApi = {
    /** Claims one document; a document held by another owner answers 409. */
    claim(input: LeaseClaimInput): Promise<PlatformReply<Envelope<unknown>>>;
    /** Claims the next free document of a collection; `data` is null when none is free. */
    claimNext(input: LeaseClaimNextInput): Promise<PlatformReply<Envelope<unknown>>>;
    extend(input: LeaseExtendInput): Promise<PlatformReply<Envelope<unknown>>>;
    release(input: LeaseHolderInput): Promise<PlatformReply<Envelope<unknown>>>;
    /** Ends the lease and writes the patch to the document in one step. */
    complete(input: LeaseCompleteInput): Promise<PlatformReply<Envelope<unknown>>>;
};

export type FilesListInput = { collection?: string; documentId?: string; cursor?: string; limit?: number };

/** `ctx.platform.files`: the files of the own app; the bytes move between the client and the file routes. */
export type FilesApi = {
    list(input?: FilesListInput): Promise<PlatformReply<Envelope<unknown>>>;
    /** Attaches the file to a document, or detaches it with `documentId: null`. */
    bind(input: { id: string; documentId: string | null }): Promise<PlatformReply<Envelope<unknown>>>;
    delete(input: { id: string }): Promise<PlatformReply<Envelope<unknown>>>;
};

export type ClientsListInput = { kind?: ClientKind; online?: boolean; cursor?: string; limit?: number };

/** `ctx.platform.clients`: the devices of the own app that are signed in, and whether they are online. */
export type ClientsApi = {
    list(input?: ClientsListInput): Promise<PlatformReply<Envelope<unknown>>>;
};
