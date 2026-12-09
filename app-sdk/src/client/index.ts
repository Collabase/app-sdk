import { callEndpoint } from "./call";
import { downloadFile } from "./download";
import { createTransport } from "./http";
import { PART_SIZE } from "./parts";
import { createSession } from "./session";
import type { AppClient, AppClientOptions, FileStatus } from "./types";
import { uploadFile } from "./upload";

export { computeDigest, hashPart, PART_SIZE, splitIntoParts, toHex } from "./parts";
export type { PartRange } from "./parts";
export type {
    AppClient,
    AppClientError,
    AppClientKind,
    AppClientOptions,
    AppClientResult,
    CallOptions,
    CreateSessionInput,
    DownloadedFile,
    DownloadOptions,
    FileStatus,
    UploadFileInput,
} from "./types";

/**
 * Typed counterpart of the client contract of an app: sessions, endpoint calls and files in parts.
 * The sign-in (OAuth with PKCE) belongs to the application, which hands the token over in `getAccessToken`.
 */
export function createAppClient(options: AppClientOptions): AppClient {
    const transport = createTransport(options);
    const partSize = options.partSize ?? PART_SIZE;
    return {
        createSession: (input) => createSession(transport, input),
        useSession(sessionId) {
            transport.setSession(sessionId);
        },
        call: (endpoint, body, callOptions) => callEndpoint(transport, endpoint, body, callOptions),
        uploadFile: (collection, input) => uploadFile(transport, collection, input, partSize),
        getFile: (fileId) =>
            transport.json<FileStatus>({ method: "GET", path: `/files/${encodeURIComponent(fileId)}` }),
        downloadFile: (fileId, downloadOptions) => downloadFile(transport, fileId, downloadOptions),
        deleteFile: (fileId) =>
            transport.json<{ success: true }>({ method: "DELETE", path: `/files/${encodeURIComponent(fileId)}` }),
    };
}
