import { z } from "zod";

export const gap = z.enum(["none", "xs", "sm", "md", "lg"]);
export const tone = z.enum(["neutral", "info", "success", "warning", "danger"]);
export const iconName = z.string().regex(/^[A-Za-z][A-Za-z0-9]{0,63}$/);
export const itemId = z.string().min(1).max(64);

export const tabItem = z.strictObject({ id: itemId, label: z.string().min(1).max(200) });

export const fieldLabel = z.string().min(1).max(200);
/** Short enough that the value always fits `REMOTE_EVENT_DETAIL_MAX_BYTES` when it travels back. */
export const textValue = z.string().max(1000);
export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const selectOption = z.strictObject({ value: itemId, label: z.string().min(1).max(200) });

export const tableCell = z.union([z.string().max(500), z.number().finite(), z.null()]);
/** The only images an app may show: files of its own package, served by the host under a short-lived address. */
export const packageImage = z
    .string()
    .max(2048)
    .regex(/^\/api\/apps\/[A-Za-z0-9_-]{1,64}\/ui\/[A-Za-z0-9._~/-]+$/)
    .refine((path) => !path.includes(".."));

/** A field of a row; it is also what a sort names, so it follows the order-by grammar of a data source. */
export const dataKey = z.string().regex(/^[A-Za-z0-9_.-]{1,100}$/);
/** How a cell reads its value: the host formats it, a row never carries markup. */
export const DATA_COLUMN_TYPES = [
    "text",
    "number",
    "date",
    "boolean",
    "status",
    "person",
    "object",
    "progress",
] as const;
export const dataColumn = z.strictObject({
    key: dataKey,
    label: z.string().min(1).max(200),
    type: z.enum(DATA_COLUMN_TYPES),
    width: z.number().int().min(60).max(600).optional(),
    sortable: z.boolean().optional(),
});
export const rowAction = z.strictObject({
    id: itemId,
    label: z.string().min(1).max(200),
    tone: z.enum(["neutral", "danger"]).optional(),
});
export const boardColumn = z.strictObject({ id: itemId, title: z.string().min(1).max(200) });

/** A path on this host: it starts with one slash, so no scheme, no `//` and no backslash or control character. */
export const internalPath = z
    .string()
    .min(1)
    .max(2048)
    .regex(/^\/(?![/\\])[^\u0000-\u0020\u007f\\]*$/);
export const noticeTone = z.enum(["info", "success", "warning", "danger"]);
export const heroStat = z.strictObject({
    value: z.number().finite().min(0).max(1_000_000_000),
    label: z.string().min(1).max(60),
    urgent: z.boolean().optional(),
});
export const breadcrumbItem = z.strictObject({ label: z.string().min(1).max(100), href: internalPath.optional() });
export const accordionItem = z.strictObject({ id: itemId, title: z.string().min(1).max(200) });


/** The most JSON bytes the value of an event may carry back to the app. */
export const REMOTE_EVENT_DETAIL_MAX_BYTES = 4096;
