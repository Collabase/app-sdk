import { z } from "zod";

export const JSON_TREE_MAX_BYTES = 262_144;
export const JSON_TREE_MAX_DEPTH = 32;
export const TRAFFIC_LIGHT_STATES = ["ok", "warning", "critical", "unknown"] as const;
export const TYPE_GLYPH_COLORS = ["blue", "green", "red", "purple", "orange", "yellow", "teal", "pink"] as const;

export type TrafficLightState = (typeof TRAFFIC_LIGHT_STATES)[number];

/** A JSON value as it travels in a prop, `null` included. */
export type RemoteJson = string | number | boolean | null | RemoteJson[] | { [key: string]: RemoteJson };

type Pending = { value: unknown; depth: number };

function isPlainObject(value: object): value is Record<string, unknown> {
    const prototype: unknown = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
}

/**
 * Whether a value is plain JSON within the depth and size limits. The walk is iterative, so a deeply nested
 * value from an app cannot exhaust the stack before the limit says no.
 */
export function isBoundedJson(value: unknown): value is RemoteJson {
    const pending: Pending[] = [{ value, depth: 0 }];
    for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
        const { value: current, depth } = next;
        if (current === null || typeof current === "string" || typeof current === "boolean") continue;
        if (typeof current === "number") {
            if (!Number.isFinite(current)) return false;
            continue;
        }
        if (typeof current !== "object" || depth >= JSON_TREE_MAX_DEPTH) return false;
        if (Array.isArray(current)) {
            pending.push(...current.map((child): Pending => ({ value: child, depth: depth + 1 })));
            continue;
        }
        if (!isPlainObject(current)) return false;
        pending.push(...Object.values(current).map((child): Pending => ({ value: child, depth: depth + 1 })));
    }
    return new TextEncoder().encode(JSON.stringify(value)).byteLength <= JSON_TREE_MAX_BYTES;
}

const objectId = z.string().min(1).max(100);
const jsonValue = z.custom<RemoteJson>(isBoundedJson, { message: "a JSON value within the size limit" });

/** A palette key or a custom colour as `#rrggbb`. */
const glyphColor = z.union([z.enum(TYPE_GLYPH_COLORS), z.string().regex(/^#[0-9a-fA-F]{6}$/)]);

/** Core objects an app shows without building them; spread into `REMOTE_ELEMENTS`. */
export const OBJECT_ELEMENTS = {
    PersonChip: {
        props: z
            .strictObject({ userId: objectId.optional(), name: z.string().min(1).max(200).optional() })
            .refine((props) => (props.userId === undefined) !== (props.name === undefined), {
                message: "exactly one of userId and name",
                path: ["userId"],
            }),
        events: [],
    },
    TypeGlyph: {
        props: z.strictObject({ type: z.string().regex(/^[A-Za-z][A-Za-z0-9]{0,63}$/), color: glyphColor.optional() }),
        events: [],
    },
    TrafficLight: {
        props: z.strictObject({ state: z.enum(TRAFFIC_LIGHT_STATES), label: z.string().min(1).max(200) }),
        events: [],
    },
    WorkItemCard: {
        props: z.strictObject({ taskId: objectId }),
        events: ["open"],
    },
    AttachmentPreview: {
        props: z.strictObject({ attachmentId: objectId }),
        events: [],
    },
    JsonTree: {
        props: z.strictObject({ value: jsonValue }),
        events: [],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const OBJECT_EVENT_DETAILS = {
    WorkItemCard: { open: objectId },
} as const;
