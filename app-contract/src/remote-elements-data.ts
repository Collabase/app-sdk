import { z } from "zod";

import { dataOrderBySchema, dataSourceSchema } from "./data-source";
import { OBJECT_LINK_TYPES } from "./object-link-types";
import {
    accordionItem,
    boardColumn,
    breadcrumbItem,
    dataColumn,
    dataKey,
    fieldLabel,
    heroStat,
    iconName,
    internalPath,
    isoDate,
    itemId,
    noticeTone,
    packageImage,
    rowAction,
    tableCell,
} from "./remote-elements-shared";

/** The data elements apps may use; see `REMOTE_ELEMENTS` in `remote-elements.ts`. */
export const DATA_ELEMENTS = {
    Table: {
        props: z.strictObject({
            label: fieldLabel,
            columns: z
                .array(
                    z.strictObject({
                        id: itemId,
                        label: z.string().min(1).max(200),
                        align: z.enum(["start", "end"]).optional(),
                    }),
                )
                .min(1)
                .max(20),
            rows: z.array(z.record(itemId, tableCell)).max(200),
            pageSize: z.number().int().min(5).max(50).optional(),
            page: z.number().int().min(1).max(40).optional(),
        }),
        events: ["pageChange"],
    },
    Avatar: {
        props: z.strictObject({
            name: z.string().min(1).max(200),
            image: packageImage.optional(),
            size: z.enum(["sm", "md", "lg"]).optional(),
        }),
        events: [],
    },
    Skeleton: {
        props: z.strictObject({
            shape: z.enum(["text", "circle", "block"]).optional(),
            lines: z.number().int().min(1).max(10).optional(),
        }),
        events: [],
    },
    EmptyState: {
        props: z.strictObject({
            title: z.string().min(1).max(200),
            description: z.string().min(1).max(500),
            illustration: z.enum(["items", "documents", "board", "requirements"]).optional(),
        }),
        events: [],
    },
    Progress: {
        props: z.strictObject({ label: fieldLabel, value: z.number().min(0).max(100) }),
        events: [],
    },
    Emoji: {
        props: z.strictObject({
            name: z.string().regex(/^[a-z0-9][a-z0-9 :'.&-]{0,63}$/),
            size: z.enum(["sm", "md", "lg"]).optional(),
        }),
        events: [],
    },
    ObjectLink: {
        props: z.strictObject({ type: z.enum(OBJECT_LINK_TYPES), id: z.string().min(1).max(100) }),
        events: [],
    },
    RecordTable: {
        props: z.strictObject({
            label: fieldLabel,
            columns: z.array(dataColumn).min(1).max(20),
            source: dataSourceSchema,
            rowActions: z.array(rowAction).min(1).max(10).optional(),
            selectable: z.boolean().optional(),
            empty: z
                .strictObject({ title: z.string().min(1).max(200), description: z.string().min(1).max(500) })
                .optional(),
        }),
        events: ["sort", "select", "rowAction", "open"],
    },
    List: {
        props: z.strictObject({
            label: fieldLabel,
            source: dataSourceSchema,
            titleKey: dataKey,
            subtitleKey: dataKey.optional(),
            statusKey: dataKey.optional(),
            avatarKey: dataKey.optional(),
        }),
        events: ["open"],
    },
    Board: {
        props: z.strictObject({
            label: fieldLabel,
            columns: z.array(boardColumn).min(1).max(12),
            source: dataSourceSchema,
            columnKey: dataKey,
            cardTitleKey: dataKey,
            cardSubtitleKey: dataKey.optional(),
            cardStatusKey: dataKey.optional(),
            cardAvatarKey: dataKey.optional(),
        }),
        events: ["move", "open"],
    },
    Calendar: {
        props: z.strictObject({
            label: fieldLabel,
            view: z.enum(["month", "week", "agenda"]),
            source: dataSourceSchema,
            startKey: dataKey,
            endKey: dataKey.optional(),
            titleKey: dataKey,
        }),
        events: ["open", "rangeChange"],
    },
    Alert: {
        props: z.strictObject({
            tone: noticeTone,
            title: z.string().min(1).max(200).optional(),
            description: z.string().min(1).max(500).optional(),
            dismissible: z.boolean().optional(),
        }),
        events: ["dismiss"],
    },
    Banner: {
        props: z.strictObject({
            tone: noticeTone,
            title: z.string().min(1).max(200),
            description: z.string().min(1).max(500).optional(),
            icon: iconName.optional(),
        }),
        events: [],
    },
    HeroBanner: {
        props: z.strictObject({
            title: z.string().min(1).max(200),
            description: z.string().min(1).max(500).optional(),
            icon: iconName.optional(),
            stats: z.array(heroStat).min(1).max(4).optional(),
        }),
        events: [],
    },
    PageHeader: {
        props: z.strictObject({
            title: z.string().min(1).max(200),
            subtitle: z.string().min(1).max(300).optional(),
            icon: iconName.optional(),
            back: internalPath.optional(),
        }),
        events: [],
    },
    SectionHeader: {
        props: z.strictObject({
            title: z.string().min(1).max(200),
            description: z.string().min(1).max(500).optional(),
            icon: iconName.optional(),
        }),
        events: [],
    },
    Breadcrumb: {
        props: z.strictObject({ items: z.array(breadcrumbItem).min(1).max(8) }),
        events: [],
    },
    Accordion: {
        props: z.strictObject({
            items: z.array(accordionItem).min(1).max(30),
            multiple: z.boolean().optional(),
            value: z.array(itemId).max(30).optional(),
        }),
        events: ["change"],
    },
} as const;

/** The event values of the data elements. */
export const DATA_EVENT_DETAILS = {
    RecordTable: {
        sort: dataOrderBySchema,
        select: z.array(z.string().min(1).max(100)).max(50),
        rowAction: z.strictObject({ rowId: z.string().min(1).max(100), action: itemId }),
        open: z.string().min(1).max(100),
    },
    List: { open: z.string().min(1).max(100) },
    Board: {
        move: z.strictObject({
            id: z.string().min(1).max(100),
            toColumn: itemId,
            position: z.number().int().min(0).max(100_000),
        }),
        open: z.string().min(1).max(100),
    },
    Calendar: {
        open: z.string().min(1).max(100),
        rangeChange: z.strictObject({ start: isoDate, end: isoDate }),
    },
    Accordion: { change: z.array(itemId).max(30) },
} as const;
