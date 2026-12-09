import { z } from "zod";

const itemId = z.string().min(1).max(64);
const fieldLabel = z.string().min(1).max(200);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const dayOrEmpty = z.union([isoDate, z.literal("")]);
const timeOfDay = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const timeOrEmpty = z.union([timeOfDay, z.literal("")]);
const bound = z.number().finite().min(-1_000_000_000).max(1_000_000_000);

/** The most tags a tag input holds, and the most characters of one tag. */
export const TAG_INPUT_MAX_ITEMS = 20;
export const TAG_INPUT_MAX_LENGTH = 60;
const tag = z.string().min(1).max(TAG_INPUT_MAX_LENGTH);

const option = z.strictObject({ value: itemId, label: z.string().min(1).max(200) });

/**
 * The remaining form elements; they are spread into `REMOTE_ELEMENTS`. Every field carries a `label`, and
 * `FormField` adds a description and an error around a field that is its child.
 */
export const FORM_EXTRA_ELEMENTS = {
    RadioGroup: {
        props: z.strictObject({
            label: fieldLabel,
            options: z.array(option).min(1).max(50),
            value: itemId.optional(),
            orientation: z.enum(["horizontal", "vertical"]).optional(),
        }),
        events: ["change"],
    },
    Slider: {
        props: z
            .strictObject({
                label: fieldLabel,
                min: bound,
                max: bound,
                step: bound.positive(),
                value: bound,
            })
            .refine((props) => props.min < props.max, { message: "min below max", path: ["max"] })
            .refine((props) => props.value >= props.min && props.value <= props.max, {
                message: "value within min and max",
                path: ["value"],
            }),
        events: ["change"],
    },
    NumberField: {
        props: z
            .strictObject({
                label: fieldLabel,
                value: bound.nullable().optional(),
                min: bound.optional(),
                max: bound.optional(),
                step: bound.positive().optional(),
                unit: z.string().min(1).max(20).optional(),
            })
            .refine((props) => props.min === undefined || props.max === undefined || props.min <= props.max, {
                message: "min not above max",
                path: ["max"],
            }),
        events: ["change"],
    },
    TagInput: {
        props: z.strictObject({
            label: fieldLabel,
            value: z.array(tag).max(TAG_INPUT_MAX_ITEMS),
            suggestions: z.array(tag).max(50).optional(),
        }),
        events: ["change"],
    },
    DateRangePicker: {
        props: z.strictObject({ label: fieldLabel, from: dayOrEmpty.optional(), to: dayOrEmpty.optional() }),
        events: ["change"],
    },
    TimePicker: {
        props: z.strictObject({ label: fieldLabel, value: timeOrEmpty }),
        events: ["change"],
    },
    FormField: {
        props: z.strictObject({
            label: fieldLabel,
            description: z.string().min(1).max(500).optional(),
            error: z.string().min(1).max(500).optional(),
            required: z.boolean().optional(),
        }),
        events: [],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const FORM_EXTRA_EVENT_DETAILS = {
    RadioGroup: { change: itemId },
    Slider: { change: bound },
    NumberField: { change: bound.nullable() },
    TagInput: { change: z.array(tag).max(TAG_INPUT_MAX_ITEMS) },
    DateRangePicker: { change: z.strictObject({ from: dayOrEmpty, to: dayOrEmpty }) },
    TimePicker: { change: timeOrEmpty },
} as const;
