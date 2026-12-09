import { z } from "zod";

import { functionSourceSchema } from "./data-source";

const itemId = z.string().min(1).max(64);
const iconName = z.string().regex(/^[A-Za-z][A-Za-z0-9]{0,63}$/);
const fieldLabel = z.string().min(1).max(200);

/** One entry of a menu; the dropdown menu and the context menu read the same shape. */
export const menuItem = z.strictObject({
    id: itemId,
    label: z.string().min(1).max(200),
    icon: iconName.optional(),
    tone: z.enum(["neutral", "danger"]).optional(),
    disabled: z.boolean().optional(),
});

const side = z.enum(["top", "right", "bottom", "left"]);

const commandItem = z.strictObject({
    id: itemId,
    label: z.string().min(1).max(200),
    group: z.string().min(1).max(60).optional(),
    icon: iconName.optional(),
});

const toggleItem = z.strictObject({
    id: itemId,
    label: z.string().min(1).max(60),
    icon: iconName.optional(),
    disabled: z.boolean().optional(),
});

/** The most entries a command list holds inline; a function source pages instead. */
export const COMMAND_MAX_ITEMS = 200;

/** How long the host waits after the last keystroke before it asks a function source or reports `query`. */
export const COMMAND_QUERY_DEBOUNCE_MS = 200;

/** The most characters a command query carries back to the app. */
export const COMMAND_QUERY_MAX_LENGTH = 200;

/** Elements whose direct children with a `slot` attribute are content parts, not plain children. */
export const OVERLAY_SLOTTED_ELEMENTS = ["Popover", "HoverCard"] as const;

/**
 * Overlays and selection elements; they are spread into `REMOTE_ELEMENTS`. The host owns every layer: an
 * app names what is shown and never where.
 */
export const OVERLAY_ELEMENTS = {
    Popover: {
        props: z.strictObject({ title: z.string().min(1).max(200).optional(), side: side.optional() }),
        events: ["openChange"],
    },
    HoverCard: {
        props: z.strictObject({ side: side.optional() }),
        events: [],
    },
    ContextMenu: {
        props: z.strictObject({ label: fieldLabel, items: z.array(menuItem).min(1).max(50) }),
        events: ["select"],
    },
    Command: {
        props: z
            .strictObject({
                label: fieldLabel,
                placeholder: z.string().max(200).optional(),
                items: z.array(commandItem).max(COMMAND_MAX_ITEMS).optional(),
                source: functionSourceSchema.optional(),
            })
            .refine((props) => (props.items === undefined) !== (props.source === undefined), {
                message: "exactly one of items and source",
            }),
        events: ["select", "query"],
    },
    ToggleGroup: {
        props: z.strictObject({
            label: fieldLabel,
            items: z.array(toggleItem).min(1).max(20),
            value: z.array(itemId).max(20).optional(),
            multiple: z.boolean().optional(),
        }),
        events: ["change"],
    },
    ButtonGroup: {
        props: z.strictObject({
            label: fieldLabel.optional(),
            orientation: z.enum(["horizontal", "vertical"]).optional(),
        }),
        events: [],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const OVERLAY_EVENT_DETAILS = {
    Popover: { openChange: z.boolean() },
    ContextMenu: { select: itemId },
    Command: { select: itemId, query: z.string().max(COMMAND_QUERY_MAX_LENGTH) },
    ToggleGroup: { change: z.array(itemId).max(20) },
} as const;
