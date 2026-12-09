export type AppClientKind = "desktop" | "agent";

export interface AppClientError {
    status: number;
    code: string;
    message: string;
    retryAfterSeconds?: number;
}

export type AppClientResult<T> = { ok: true; value: T } | { ok: false; error: AppClientError };

export interface AppClientOptions {
    /** Address of the instance without a path. */
    baseUrl: string;
    appId: string;
    getAccessToken: (options: { forceRefresh: boolean }) => Promise<string>;
    fetch?: typeof fetch;
    /** Only for tests against the mock server: client and server must agree on the part size. */
    partSize?: number;
}

export interface CreateSessionInput {
    kind: AppClientKind;
    name: string;
    platform?: string;
}

export interface CallOptions {
    idempotencyKey?: string;
    signal?: AbortSignal;
}

export interface UploadFileInput {
    name: string;
    data: Blob;
    contentType?: string;
    spaceId?: string;
    entityRef?: { type: string; id: string };
    documentId?: string;
    resumeFileId?: string;
    onProgress?: (sentParts: number, partCount: number) => void;
    signal?: AbortSignal;
}

export interface FileStatus {
    status: "UPLOADING" | "READY";
    size: number;
    digest: string;
    partCount: number;
    received: number[];
}

export interface DownloadOptions {
    range?: { start: number; end?: number };
    signal?: AbortSignal;
}

export interface DownloadedFile {
    stream: ReadableStream<Uint8Array>;
    size: number;
    digest: string;
    partial: boolean;
}

export interface AppClient {
    createSession(input: CreateSessionInput): Promise<AppClientResult<{ sessionId: string }>>;
    useSession(sessionId: string): void;
    call<T>(endpoint: string, body: unknown, options?: CallOptions): Promise<AppClientResult<T | null>>;
    uploadFile(
        collection: string,
        input: UploadFileInput,
    ): Promise<AppClientResult<{ fileId: string; digest: string }>>;
    getFile(fileId: string): Promise<AppClientResult<FileStatus>>;
    downloadFile(fileId: string, options?: DownloadOptions): Promise<AppClientResult<DownloadedFile>>;
    deleteFile(fileId: string): Promise<AppClientResult<{ success: true }>>;
}
