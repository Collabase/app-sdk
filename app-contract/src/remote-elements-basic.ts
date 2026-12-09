import { z } from "zod";

import { menuItem } from "./remote-elements-overlay";
import {
    fieldLabel,
    gap,
    iconName,
    isoDate,
    itemId,
    selectOption,
    tabItem,
    textValue,
    tone,
} from "./remote-elements-shared";

/** The basic elements apps may use; see `REMOTE_ELEMENTS` in `remote-elements.ts`. */
export const BASIC_ELEMENTS = {
    Stack: {
        props: z.strictObject({
            direction: z.enum(["vertical", "horizontal"]).optional(),
            gap: gap.optional(),
            align: z.enum(["start", "center", "end", "stretch"]).optional(),
            justify: z.enum(["start", "center", "end", "between"]).optional(),
        }),
        events: [],
    },
    Heading: {
        props: z.strictObject({ level: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional() }),
        events: [],
    },
    Text: {
        props: z.strictObject({
            tone: z.enum(["default", "muted", "danger", "success"]).optional(),
            size: z.enum(["sm", "md"]).optional(),
            weight: z.enum(["regular", "medium"]).optional(),
        }),
        events: [],
    },
    Button: {
        props: z.strictObject({
            variant: z.enum(["primary", "secondary", "ghost", "danger"]).optional(),
            size: z.enum(["sm", "md"]).optional(),
            disabled: z.boolean().optional(),
            loading: z.boolean().optional(),
        }),
        events: ["press"],
    },
    Card: {
        props: z.strictObject({ padding: z.enum(["none", "sm", "md"]).optional() }),
        events: [],
    },
    Inline: {
        props: z.strictObject({
            gap: gap.optional(),
            align: z.enum(["start", "center", "end", "baseline"]).optional(),
            justify: z.enum(["start", "center", "end", "between"]).optional(),
            wrap: z.boolean().optional(),
        }),
        events: [],
    },
    Grid: {
        props: z.strictObject({
            columns: z.number().int().min(1).max(6).optional(),
            gap: gap.optional(),
        }),
        events: [],
    },
    Section: {
        props: z.strictObject({
            title: z.string().min(1).max(200).optional(),
            description: z.string().max(500).optional(),
        }),
        events: [],
    },
    Separator: {
        props: z.strictObject({ orientation: z.enum(["horizontal", "vertical"]).optional() }),
        events: [],
    },
    Badge: {
        props: z.strictObject({ tone: tone.optional() }),
        events: [],
    },
    StatusPill: {
        props: z.strictObject({ label: z.string().min(1).max(60), tone: tone.optional() }),
        events: [],
    },
    Link: {
        props: z.strictObject({ href: z.string().min(1).max(2048), label: z.string().min(1).max(200) }),
        events: ["press"],
    },
    Icon: {
        props: z.strictObject({
            name: iconName,
            size: z.enum(["sm", "md", "lg"]).optional(),
            label: z.string().min(1).max(200).optional(),
        }),
        events: [],
    },
    IconButton: {
        props: z.strictObject({
            icon: iconName,
            label: z.string().min(1).max(200),
            variant: z.enum(["ghost", "secondary", "primary", "danger"]).optional(),
            disabled: z.boolean().optional(),
        }),
        events: ["press"],
    },
    DropdownMenu: {
        props: z.strictObject({ label: z.string().min(1).max(200), items: z.array(menuItem).min(1).max(50) }),
        events: ["select"],
    },
    Dialog: {
        props: z.strictObject({
            open: z.boolean(),
            title: z.string().min(1).max(200),
            description: z.string().max(500).optional(),
            size: z.enum(["sm", "md", "lg"]).optional(),
        }),
        events: ["close"],
    },
    Tabs: {
        props: z.strictObject({ items: z.array(tabItem).min(1).max(20), value: itemId.optional() }),
        events: ["change"],
    },
    Tooltip: {
        props: z.strictObject({ content: z.string().min(1).max(200) }),
        events: [],
    },
    TextField: {
        props: z.strictObject({
            label: fieldLabel,
            value: textValue.optional(),
            placeholder: z.string().max(200).optional(),
            type: z.enum(["text", "email", "url"]).optional(),
            disabled: z.boolean().optional(),
        }),
        events: ["change"],
    },
    TextArea: {
        props: z.strictObject({
            label: fieldLabel,
            value: textValue.optional(),
            placeholder: z.string().max(200).optional(),
            rows: z.number().int().min(2).max(12).optional(),
            disabled: z.boolean().optional(),
        }),
        events: ["change"],
    },
    Select: {
        props: z.strictObject({
            label: fieldLabel,
            options: z.array(selectOption).min(1).max(200),
            value: itemId.optional(),
            placeholder: z.string().max(200).optional(),
            disabled: z.boolean().optional(),
        }),
        events: ["change"],
    },
    Checkbox: {
        props: z.strictObject({ label: fieldLabel, checked: z.boolean().optional(), disabled: z.boolean().optional() }),
        events: ["change"],
    },
    Switch: {
        props: z.strictObject({ label: fieldLabel, checked: z.boolean().optional(), disabled: z.boolean().optional() }),
        events: ["change"],
    },
    DatePicker: {
        props: z.strictObject({
            label: fieldLabel,
            value: z.union([isoDate, z.literal("")]).optional(),
            minDate: isoDate.optional(),
        }),
        events: ["change"],
    },
    PersonPicker: {
        props: z.strictObject({ label: fieldLabel, value: itemId.nullable().optional() }),
        events: ["change"],
    },
} as const;

/** The event values of the basic elements. */
export const BASIC_EVENT_DETAILS = {
    DropdownMenu: { select: itemId },
    Tabs: { change: itemId },
    TextField: { change: textValue },
    TextArea: { change: textValue },
    Select: { change: itemId },
    Checkbox: { change: z.boolean() },
    Switch: { change: z.boolean() },
    DatePicker: { change: z.union([isoDate, z.literal("")]) },
    PersonPicker: { change: itemId.nullable() },
    Table: { pageChange: z.number().int().min(1).max(40) },
} as const;
