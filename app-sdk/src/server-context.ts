import type { AppScopeArea } from "@getcollabase/app-contract";

import type { AiApi } from "./ai";
import type { ApiClients } from "./api";
import type { AuditApi } from "./audit";
import type { AutomationApi } from "./automation";
import type { EntityPropertiesApi } from "./entity-properties";
import type { NotifyApi } from "./notify";
import type { ClientsApi, FilesApi, LeasesApi } from "./platform-clients";
import type { SearchApi } from "./search";

/** An area of `/api/v1` the manifest can declare; derived from the contract, so a new area appears here without a change. */
export type ApiArea = AppScopeArea;

export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** A path below `/api/v1/` that starts with an area an app may declare. */
export type ApiPath = `/api/v1/${ApiArea}` | `/api/v1/${ApiArea}/${string}`;

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type ApiRequestInit = {
    query?: Record<string, string | number | boolean>;
    body?: JsonValue;
};

/** What the host hands back for a platform or API call: the HTTP status and the decoded body. */
export type PlatformReply<T = unknown> = { status: number; body: T };

export type Envelope<T> = { data: T } | { error: { code: string; message: string } };

export type DocumentData = Record<string, JsonValue>;

export type AppDocument = {
    id: string;
    collection: string;
    data: DocumentData;
    spaceId: string | null;
    entity: { type: string; id: string } | null;
    createdAt: string;
    updatedAt: string;
};

export type DocumentPage = { items: AppDocument[]; nextCursor: string | null };

export type DocumentQuery = {
    /** JSON object of equality filters on indexed fields. */
    filter?: string;
    /** `field` or `field:desc`. */
    orderBy?: string;
    limit?: number;
    cursor?: string;
};

export type CreateDocumentOptions = { spaceId?: string; entity?: { type: string; id: string } };

export type PatchDocumentOptions = { expectedUpdatedAt?: string };

export type CollectionsApi = {
    list(name: string, query?: DocumentQuery): Promise<PlatformReply<Envelope<DocumentPage>>>;
    get(name: string, id: string): Promise<PlatformReply<Envelope<AppDocument>>>;
    create(
        name: string,
        data: DocumentData,
        options?: CreateDocumentOptions,
    ): Promise<PlatformReply<Envelope<AppDocument>>>;
    patch(
        name: string,
        id: string,
        patch: DocumentData,
        options?: PatchDocumentOptions,
    ): Promise<PlatformReply<Envelope<AppDocument>>>;
    delete(name: string, id: string): Promise<PlatformReply<Envelope<{ success: boolean }>>>;
};

export type KvApi = {
    get(key: string): Promise<PlatformReply<Envelope<{ value: JsonValue } | null>>>;
    set(
        key: string,
        value: JsonValue,
        options?: { ttlSeconds?: number },
    ): Promise<PlatformReply<Envelope<{ value: JsonValue }>>>;
    delete(key: string): Promise<PlatformReply<Envelope<{ deleted: boolean }>>>;
};

/** Values are `null` when the stored value no longer fits the schema; secrets are plain text and never logged. */
export type SettingsApi = {
    get(): Promise<PlatformReply<Envelope<{ values: Record<string, JsonValue>; secrets: Record<string, string> }>>>;
};

export type JobStatus = "QUEUED" | "RUNNING" | "SUCCEEDED" | "FAILED" | "CANCELLED";

/** A job as the platform shows it; arguments, checkpoint and result stay with the platform. */
export type AppJob = {
    id: string;
    key: string;
    fn: string;
    status: JobStatus;
    progress: number;
    progressLabel: string | null;
    segments: number;
    attempt: number;
    errorCode: string | null;
    createdAt: string;
    startedAt: string | null;
    finishedAt: string | null;
};

export type JobsApi = {
    /** Starts a job the manifest declares; a repeated start with the same `idempotencyKey` answers 200 with the first job. */
    start(
        key: string,
        args: JsonValue | undefined,
        options: { idempotencyKey: string },
    ): Promise<PlatformReply<Envelope<AppJob>>>;
    get(id: string): Promise<PlatformReply<Envelope<AppJob>>>;
    cancel(id: string): Promise<PlatformReply<Envelope<AppJob>>>;
    list(query?: {
        limit?: number;
        cursor?: string;
        status?: JobStatus;
    }): Promise<PlatformReply<Envelope<{ items: AppJob[]; nextCursor: string | null }>>>;
};

export type FetchInit = { method?: string; headers?: Record<string, string>; body?: string };

export type FetchResponse = {
    status: number;
    ok: boolean;
    body: string;
    text(): Promise<string>;
    json(): Promise<unknown>;
};

/** The raw call the host provides; the typed clients of `ctx.api` are built on it. */
export type ApiRequester = {
    request<T = unknown>(method: ApiMethod, path: ApiPath, init?: ApiRequestInit): Promise<PlatformReply<Envelope<T>>>;
};

/**
 * What a server function receives next to its arguments. `api` and `platform` act for the person who called,
 * `fetch` reaches only the hosts the admin confirmed. `api` carries the raw `request` and one typed client per
 * area the manifest declares: `ctx.api.tasks.list()`.
 */
export type ServerContext = {
    userId: string;
    locale: string;
    spaceId?: string;
    /** Areas of `/api/v1` the consented scopes reach; when set, only these areas get a client. */
    scopeAreas?: readonly string[];
    api: ApiRequester & ApiClients;
    platform: {
        collections: CollectionsApi;
        kv: KvApi;
        settings: SettingsApi;
        jobs: JobsApi;
        ai: AiApi;
        /** Needs the capability `audit`. */
        audit: AuditApi;
        /** Reports the triggers the manifest declares to the automation. */
        automation: AutomationApi;
        /** Needs the capability `notify`. */
        notify: NotifyApi;
        entityProperties: EntityPropertiesApi;
        leases: LeasesApi;
        files: FilesApi;
        clients: ClientsApi;
    };
    /** Searches with the rights of the person; needs `search:read` and the scope of each kind. */
    search: SearchApi;
    /** The same as `platform.ai`: a model call of the instance with the guardrails of the host; needs the capability `ai`. */
    ai: AiApi;
    fetch(url: string, init?: FetchInit): Promise<FetchResponse>;
};

/** The context as the host hands it over, before the typed clients are added; `api` is missing when the call has no token. */
export type HostServerContext = Omit<ServerContext, "api"> & { api?: ApiRequester };
