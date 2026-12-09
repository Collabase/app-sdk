// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `search` area of `/api/v1`. */
export function createSearchClient(call: ApiCall) {
    return {
        /** The neighbourhood of a work item, page or test case as nodes and edges (at most 150 nodes); a kind without its scope is left out */
        listGraph: (query?: { type?: QueryValue; id?: QueryValue; depth?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/graph`, { query }),
        /** Projects, work items and portfolios a link may point at (target, q), or labels for stored ids (ids) */
        listReferences: (query?: { target?: QueryValue; q?: QueryValue; ids?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/references`, { query }),
        /** Search one kind of object with a CQL query, a page at a time (also needs the scope of the kind) */
        create: (body: { entity: string; cqlText?: string; sort?: Array<{ field: string; direction: "ASC" | "DESC" }>; columns?: Array<string>; limit?: number; cursor?: string; context?: { projectId?: string; spaceId?: string; objectTypeId?: string } }) =>
            call<unknown>("POST", `/api/v1/search`, { body }),
        /** Count, sum or average a query, grouped by up to two fields (also needs the scope of the kind) */
        postAggregate: (body: { entity: string; cqlText?: string; measure?: { kind: "count" } | { kind: "sum" | "avg"; field: string }; groupBy?: Array<{ field: string; interval?: "day" | "week" | "month" | "quarter" | "year" }>; context?: { projectId?: string; spaceId?: string; objectTypeId?: string } }) =>
            call<unknown>("POST", `/api/v1/search/aggregate`, { body }),
        /** The fields the key's owner may use on a kind of object (also needs the scope of the kind) */
        listFields: (query?: { entity?: QueryValue; projectId?: QueryValue; spaceId?: QueryValue; objectTypeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/search/fields`, { query }),
        /** At most five suggestions per kind of object for what was typed; a kind named in entities needs its scope */
        listSuggest: (query?: { q?: QueryValue; entities?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/search/suggest`, { query }),
        /** The values the key's owner can pick for a field, a page at a time (also needs the scope of the kind) */
        listValues: (query?: { entity?: QueryValue; field?: QueryValue; q?: QueryValue; cursor?: QueryValue; limit?: QueryValue; projectId?: QueryValue; spaceId?: QueryValue; objectTypeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/search/values`, { query }),
    };
}
