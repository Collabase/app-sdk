import { z } from "zod";

import { functionNameSchema, kebabNameSchema } from "./ids";
import { jsonArgsSchema } from "./protocol";

export const DATA_SOURCE_MAX_INLINE_ROWS = 500;
export const DATA_SOURCE_MAX_PAGE_SIZE = 100;
export const DATA_SOURCE_MAX_RESPONSE_BYTES = 1_048_576;

const ORDER_BY_PATTERN = /^[A-Za-z0-9_.-]{1,100}(:(asc|desc))?$/;
const MAX_FILTER_KEYS = 10;
const MAX_CURSOR_LENGTH = 2_000;

/** One row of a data view: plain JSON the host shows through the cell types of the element, never as HTML. */
export const dataRowSchema = z.record(z.string(), z.json());
export type DataRow = z.infer<typeof dataRowSchema>;

export const dataFilterSchema = z
    .record(z.string().min(1).max(100), z.union([z.string(), z.number()]))
    .refine((filter) => Object.keys(filter).length <= MAX_FILTER_KEYS, { message: "too many filter fields" });
export const dataOrderBySchema = z.string().regex(ORDER_BY_PATTERN);

const collectionSourceSchema = z.strictObject({
    kind: z.literal("collection"),
    name: kebabNameSchema,
    query: z.strictObject({ filter: dataFilterSchema.optional(), orderBy: dataOrderBySchema.optional() }).default({}),
});

/** A server function of the app that answers with pages of rows. */
export const functionSourceSchema = z.strictObject({
    kind: z.literal("function"),
    fn: functionNameSchema,
    args: jsonArgsSchema.pipe(z.record(z.string(), z.json())).default({}),
});

const rowsSourceSchema = z.strictObject({
    kind: z.literal("rows"),
    rows: z.array(dataRowSchema).max(DATA_SOURCE_MAX_INLINE_ROWS),
});

/** Where a data view gets its rows: inline (at most 500), a collection of the app, or a server function that pages. */
export const dataSourceSchema = z.discriminatedUnion("kind", [
    rowsSourceSchema,
    collectionSourceSchema,
    functionSourceSchema,
]);
export type DataSource = z.infer<typeof dataSourceSchema>;

/** The two kinds that need the host to read: inline rows travel with the element and need no request. */
export const remoteDataSourceSchema = z.discriminatedUnion("kind", [collectionSourceSchema, functionSourceSchema]);
export type RemoteDataSource = z.infer<typeof remoteDataSourceSchema>;

/** What the host asks for per page; `orderBy` and `filter` replace the ones the source names. */
export const dataSourceRequestSchema = z.strictObject({
    source: remoteDataSourceSchema,
    cursor: z.string().min(1).max(MAX_CURSOR_LENGTH).nullish(),
    limit: z.number().int().min(1).max(DATA_SOURCE_MAX_PAGE_SIZE).optional(),
    orderBy: dataOrderBySchema.optional(),
    filter: dataFilterSchema.optional(),
    context: z.strictObject({
        spaceId: z.string().min(1).optional(),
        projectId: z.string().min(1).optional(),
        taskId: z.string().min(1).optional(),
        pageId: z.string().min(1).optional(),
        registryObjectId: z.string().min(1).optional(),
        entry: z.strictObject({ kind: z.literal("page"), pageKey: kebabNameSchema }),
    }),
});
export type DataSourceRequest = z.infer<typeof dataSourceRequestSchema>;

/** One page of rows, the same for a collection and for the answer of a function. */
export const dataPageSchema = z.strictObject({
    rows: z.array(dataRowSchema).max(DATA_SOURCE_MAX_PAGE_SIZE),
    nextCursor: z.string().min(1).max(MAX_CURSOR_LENGTH).nullable(),
});
export type DataPage = z.infer<typeof dataPageSchema>;
