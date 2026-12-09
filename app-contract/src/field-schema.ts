import type { AppSettingsProperty, AppSettingsSchema } from "./settings-schema";

/** Mirrors the fields of the core `FieldSchema` that a settings property can produce. */
export type AppFieldSchema = {
    key: string;
    label: string;
    type: "text" | "select" | "secret" | "number" | "boolean";
    required?: boolean;
    description?: string;
    options?: { label: string; value: string }[];
    defaultValue?: string;
    min?: number;
    max?: number;
};

function stringifyDefault(value: boolean | number | undefined): string | undefined {
    return value === undefined ? undefined : String(value);
}

function mapProperty(key: string, property: AppSettingsProperty, required: boolean): AppFieldSchema {
    const common = { key, label: property.title, required, description: property.description };

    if (property.type === "boolean")
        return { ...common, type: "boolean", defaultValue: stringifyDefault(property.default) };
    if (property.type === "number") {
        const defaultValue = stringifyDefault(property.default);
        return { ...common, type: "number", min: property.minimum, max: property.maximum, defaultValue };
    }
    if ("format" in property) return { ...common, type: "secret" };
    if ("enum" in property) {
        const options = property.enum.map((value) => ({ label: value, value }));
        return { ...common, type: "select", options, defaultValue: property.default };
    }
    return { ...common, type: "text", defaultValue: property.default };
}

/** Takes a schema that `settingsSchemaSchema` already parsed, so there is no error case. */
export function toFieldSchema(schema: AppSettingsSchema): AppFieldSchema[] {
    const required = new Set(schema.required ?? []);
    return Object.entries(schema.properties).map(([key, property]) => mapProperty(key, property, required.has(key)));
}
