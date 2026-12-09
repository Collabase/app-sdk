import { z } from "zod";

import { i18nKeySchema, SETTINGS_KEY_PATTERN } from "./ids";

const MAX_PROPERTIES = 40;
const MAX_ENUM_VALUES = 50;

const base = { title: i18nKeySchema, description: i18nKeySchema.optional() };

const textProperty = z.strictObject({ ...base, type: z.literal("string"), default: z.string().optional() });

const selectProperty = z.strictObject({
    ...base,
    type: z.literal("string"),
    enum: z.array(z.string()).min(1).max(MAX_ENUM_VALUES),
    default: z.string().optional(),
});

const secretProperty = z.strictObject({ ...base, type: z.literal("string"), format: z.literal("secret") });

const numberProperty = z.strictObject({
    ...base,
    type: z.literal("number"),
    minimum: z.number().optional(),
    maximum: z.number().optional(),
    default: z.number().optional(),
});

const booleanProperty = z.strictObject({ ...base, type: z.literal("boolean"), default: z.boolean().optional() });

/** One property of the settings schema; `default` on a secret is rejected by the strict object. */
export const settingsPropertySchema = z.union([
    secretProperty,
    selectProperty,
    textProperty,
    numberProperty,
    booleanProperty,
]);

export const settingsSchemaSchema = z.strictObject({
    type: z.literal("object"),
    properties: z
        .record(z.string().regex(SETTINGS_KEY_PATTERN), settingsPropertySchema)
        .refine((properties) => Object.keys(properties).length <= MAX_PROPERTIES, {
            message: `At most ${MAX_PROPERTIES} properties`,
        }),
    required: z.array(z.string()).optional(),
});

export type AppSettingsSchema = z.infer<typeof settingsSchemaSchema>;
export type AppSettingsProperty = z.infer<typeof settingsPropertySchema>;
