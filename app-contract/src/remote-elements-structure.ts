import { z } from "zod";

import { dataSourceSchema } from "./data-source";

const rowId = z.string().min(1).max(100);
const isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const iconName = z.string().regex(/^[A-Za-z][A-Za-z0-9]{0,63}$/);
const fieldLabel = z.string().min(1).max(200);

export const TIMELINE_ZOOMS = ["day", "week", "month", "quarter", "year"] as const;
export const TIMELINE_MAX_ROWS = 500;
export const TREE_MAX_NODES = 2000;

/** One bar of a timeline; a source gives the same fields as the keys of its rows. */
export const timelineRowSchema = z.strictObject({
    id: rowId,
    label: fieldLabel,
    start: isoDay,
    end: isoDay,
    progress: z.number().min(0).max(100).optional(),
    group: z.string().min(1).max(100).optional(),
});

/** One node of a tree; a node without a known parent is a root. */
export const treeNodeSchema = z.strictObject({
    id: rowId,
    label: fieldLabel,
    parentId: rowId.optional(),
    icon: iconName.optional(),
});

/** Views over time and hierarchy; they are spread into `REMOTE_ELEMENTS`. */
export const STRUCTURE_ELEMENTS = {
    Timeline: {
        props: z.strictObject({
            label: fieldLabel,
            rows: z.array(timelineRowSchema).max(TIMELINE_MAX_ROWS).optional(),
            source: dataSourceSchema.optional(),
            markers: z
                .array(z.strictObject({ id: rowId, label: fieldLabel, date: isoDay }))
                .max(50)
                .optional(),
            links: z
                .array(z.strictObject({ from: rowId, to: rowId }))
                .max(500)
                .optional(),
            zoom: z.enum(TIMELINE_ZOOMS).optional(),
        }),
        events: ["rowChange", "open"],
    },
    Tree: {
        props: z.strictObject({
            label: fieldLabel,
            nodes: z.array(treeNodeSchema).max(TREE_MAX_NODES).optional(),
            source: dataSourceSchema.optional(),
            selected: rowId.optional(),
        }),
        events: ["select", "expand"],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const STRUCTURE_EVENT_DETAILS = {
    Timeline: {
        rowChange: z.strictObject({ id: rowId, start: isoDay, end: isoDay }),
        open: rowId,
    },
    Tree: {
        select: rowId,
        expand: z.strictObject({ id: rowId, expanded: z.boolean() }),
    },
} as const;
