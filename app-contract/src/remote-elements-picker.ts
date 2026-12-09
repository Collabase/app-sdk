import { z } from "zod";

const objectId = z.string().min(1).max(100);
const fieldLabel = z.string().min(1).max(200);

export const OBJECT_PICKER_KINDS = [
    "TASK",
    "PAGE",
    "PROJECT",
    "SPACE",
    "FILTER",
    "REGISTRY_OBJECT",
    "PERSON",
    "GROUP",
] as const;
export const OBJECT_PICKER_SCOPE_TYPES = ["SPACE", "PROJECT"] as const;

/** Chosen objects one picker holds; the pairs of a change must fit the event size limit. */
export const OBJECT_PICKER_MAX_SELECTED = 25;
export const OBJECT_PICKER_MAX_HITS = 20;
export const OBJECT_PICKER_MAX_QUERY_LENGTH = 100;
export const OBJECT_PICKER_QUERY_DEBOUNCE_MS = 250;

export type ObjectPickerKind = (typeof OBJECT_PICKER_KINDS)[number];

const kind = z.enum(OBJECT_PICKER_KINDS);

/** Which kinds a space or a project can narrow; the other kinds have no place to narrow by. */
const SCOPABLE_KINDS: Readonly<Record<(typeof OBJECT_PICKER_SCOPE_TYPES)[number], readonly ObjectPickerKind[]>> = {
    SPACE: ["TASK", "PAGE", "PROJECT"],
    PROJECT: ["TASK"],
};

export const objectPickerScopeSchema = z.strictObject({ type: z.enum(OBJECT_PICKER_SCOPE_TYPES), id: objectId });

export type ObjectPickerScope = z.output<typeof objectPickerScopeSchema>;

export function scopeFitsKind(pickerKind: ObjectPickerKind, scope: ObjectPickerScope | undefined): boolean {
    return scope === undefined || SCOPABLE_KINDS[scope.type].includes(pickerKind);
}

/** What a change carries back to the app: the kind and the id of a chosen object, never a title. */
export const objectPickerRefSchema = z.strictObject({ type: kind, id: objectId });

export type ObjectPickerRef = z.output<typeof objectPickerRefSchema>;

/**
 * One hit of `POST /api/apps/[appId]/object-search`: only objects the person may open, with the title they
 * read and the path they open it at. A kind without a page of its own has no `href`.
 */
export const objectPickerHitSchema = z.strictObject({
    id: objectId,
    type: kind,
    title: z.string().min(1).max(300),
    href: z.string().min(1).max(500).optional(),
});

export type ObjectPickerHit = z.output<typeof objectPickerHitSchema>;

/** Search of core objects; spread into `REMOTE_ELEMENTS`. */
export const PICKER_ELEMENTS = {
    ObjectPicker: {
        props: z
            .strictObject({
                label: fieldLabel,
                kind,
                value: z
                    .union([objectId, z.array(objectId).max(OBJECT_PICKER_MAX_SELECTED)])
                    .nullable()
                    .optional(),
                multiple: z.boolean().optional(),
                scope: objectPickerScopeSchema.optional(),
            })
            .refine((props) => scopeFitsKind(props.kind, props.scope), {
                message: "scope fits the kind",
                path: ["scope"],
            })
            .refine((props) => !Array.isArray(props.value) || props.multiple === true, {
                message: "a list of values needs multiple",
                path: ["value"],
            }),
        events: ["change"],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const PICKER_EVENT_DETAILS = {
    ObjectPicker: {
        change: z.union([
            objectPickerRefSchema.nullable(),
            z.array(objectPickerRefSchema).max(OBJECT_PICKER_MAX_SELECTED),
        ]),
    },
} as const;
