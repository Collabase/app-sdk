import { withApiClients } from "./api-wiring";
import type { HostServerFunction, ServerFunction } from "./define";

/** The values a person passed in the query, by the argument names the declaration lists. */
export type QueryFunctionArgs = Record<string, string | number | boolean>;

/** The ids of the objects that match. They only narrow a result: what the person may see is applied afterwards. */
export type QueryFunctionResult = { ids: string[] };

/**
 * Types the named arguments and the answer of a query function and gives it the typed clients on `ctx.api`. The function runs
 * as the person who started the query and must answer within the time limit with at most 2000 ids.
 */
export type QueryFunction = ServerFunction<{ args: QueryFunctionArgs }, QueryFunctionResult>;

export function defineQueryFunction(
    handler: QueryFunction,
): HostServerFunction<{ args: QueryFunctionArgs }, QueryFunctionResult> {
    return (args, ctx) => handler(args, withApiClients(ctx));
}

export type ExportJson = string | number | boolean | null | ExportJson[] | { [key: string]: ExportJson };

/** One row the person may see: the id of the object and its cells by field key. */
export type ExportRow = { id: string; cells: Record<string, string | number> };

export type ExportField = { key: string; label: string };

/** One call of an export. Rows arrive in blocks, so a function sees every block and only the last one has `last` set. */
export type ExportCall = {
    key: string;
    source: "page" | "filterResults" | "registryObjects";
    last: boolean;
    total: number;
    fields: ExportField[];
    rows: ExportRow[];
    /** What the function answered to the previous call, `null` at the start. */
    state: ExportJson;
};

/** The answer to every call but the last: what to carry to the next one. */
export type ExportStateAnswer = { state?: ExportJson };

/** The answer to the last call: the file. The extension and type come from the declaration, not from the name. */
export type ExportFileAnswer = { filename: string; contentBase64: string };

export type ExportFormat = ServerFunction<{ export: ExportCall }, ExportStateAnswer | ExportFileAnswer>;

export function defineExportFormat(
    handler: ExportFormat,
): HostServerFunction<{ export: ExportCall }, ExportStateAnswer | ExportFileAnswer> {
    return (args, ctx) => handler(args, withApiClients(ctx));
}

const BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function encodeBase64(bytes: Uint8Array): string {
    let out = "";
    for (let index = 0; index < bytes.length; index += 3) {
        const chunk = ((bytes[index] ?? 0) << 16) | ((bytes[index + 1] ?? 0) << 8) | (bytes[index + 2] ?? 0);
        out += BASE64[(chunk >> 18) & 63] + BASE64[(chunk >> 12) & 63];
        out += index + 1 < bytes.length ? BASE64[(chunk >> 6) & 63] : "=";
        out += index + 2 < bytes.length ? BASE64[chunk & 63] : "=";
    }
    return out;
}

/** The answer of the last call for a text file such as CSV or JSON. */
export function exportTextFile(filename: string, text: string): ExportFileAnswer {
    return { filename, contentBase64: encodeBase64(new TextEncoder().encode(text)) };
}
