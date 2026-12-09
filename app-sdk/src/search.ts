import type { SearchKind } from "@getcollabase/app-contract";
import type { Envelope, JsonValue, PlatformReply, ServerContext } from "./server-context";

export { SEARCH_KIND_SCOPES, type SearchKind } from "@getcollabase/app-contract";

export type SearchContext = { projectId?: string; spaceId?: string; objectTypeId?: string };

export type SearchQueryInput = {
    entity: SearchKind;
    /** A query in the search language; empty finds everything the person may see. */
    cqlText?: string;
    sort?: { field: string; direction: "asc" | "desc" }[];
    columns?: string[];
    /** A larger value is cut down to the page size the host allows. */
    limit?: number;
    /** From the previous page; it holds only for the same query and sort. */
    cursor?: string;
    context?: SearchContext;
};

export type SearchRow = {
    id: string;
    /** Where the object lives in the app. */
    href: string;
    cells: Record<string, JsonValue>;
};

export type SearchPage = { items: SearchRow[]; nextCursor: string | null; columns: string[] };

export type SearchAggregateInput = {
    entity: SearchKind;
    cqlText?: string;
    measure?: { kind: "count" } | { kind: "sum" | "avg"; field: string };
    groupBy?: { field: string; interval?: string }[];
    context?: SearchContext;
};

export type SearchSuggestion = { id: string; title: string; href?: string; [key: string]: JsonValue | undefined };

export type SearchSuggestGroup = { entity: string; items: SearchSuggestion[] };

/** What the host answers for a search call; the same envelope as every other platform call. */
export type SearchApi = {
    query(input: SearchQueryInput): Promise<PlatformReply<Envelope<SearchPage>>>;
    aggregate(input: SearchAggregateInput): Promise<PlatformReply<Envelope<JsonValue>>>;
    suggest(
        typed: string,
        options?: { entities?: SearchKind[] },
    ): Promise<PlatformReply<Envelope<{ groups: SearchSuggestGroup[] }>>>;
};

/**
 * The answer of a search as a value: a missing scope is `insufficient_scope` with the scope named, a
 * query the host could not run is `invalid` with the code of the problem; anything else unexpected
 * is `failed` with the status.
 */
export type SearchOutcome<T> =
    | { status: "ok"; value: T }
    | { status: "insufficient_scope"; scope: string }
    | { status: "invalid"; code: string }
    | { status: "failed"; httpStatus: number; code: string };

function errorOf(body: unknown): { code: string; scope: string | null } {
    const error = typeof body === "object" && body !== null && "error" in body ? body.error : null;
    if (typeof error !== "object" || error === null) return { code: "REQUEST_FAILED", scope: null };
    const code = "code" in error && typeof error.code === "string" ? error.code : "REQUEST_FAILED";
    const scope = "scope" in error && typeof error.scope === "string" ? error.scope : null;
    return { code, scope };
}

/** Turns a reply of `ctx.search` into a `SearchOutcome`; it never throws for an answer the host gave. */
export function searchOutcome<T>(reply: PlatformReply<Envelope<T>>): SearchOutcome<T> {
    const { status, body } = reply;
    if (status >= 200 && status < 300 && typeof body === "object" && body !== null && "data" in body)
        return { status: "ok", value: body.data };
    const { code, scope } = errorOf(body);
    if (status === 403 && code === "INSUFFICIENT_SCOPE" && scope !== null)
        return { status: "insufficient_scope", scope };
    if (status === 422) return { status: "invalid", code };
    return { status: "failed", httpStatus: status, code };
}

/** A page of a query over what the person may see; `nextCursor` is null on the last page. */
export async function query(
    ctx: Pick<ServerContext, "search">,
    input: SearchQueryInput,
): Promise<SearchOutcome<SearchPage>> {
    return searchOutcome(await ctx.search.query(input));
}

/** The count, sum or groups of a query over what the person may see. */
export async function aggregate(
    ctx: Pick<ServerContext, "search">,
    input: SearchAggregateInput,
): Promise<SearchOutcome<JsonValue>> {
    return searchOutcome(await ctx.search.aggregate(input));
}
