import { z } from "zod";

import { EXPORT_EXTENSIONS } from "./export-types";
import { fieldNameSchema, functionNameSchema, i18nKeySchema, kebabNameSchema } from "./ids";

export const QUERY_FUNCTION_ENTITIES = ["TASK", "PAGE"] as const;
export const QUERY_FUNCTION_ARG_TYPES = ["text", "number", "date", "boolean"] as const;
export const EXPORT_SOURCES = ["page", "filterResults", "registryObjects"] as const;

export const MAX_QUERY_FUNCTIONS = 10;
export const MAX_QUERY_FUNCTION_ARGS = 3;
export const MAX_REPORT_TYPES = 5;
export const MAX_EXPORT_FORMATS = 5;

const queryFunctionSchema = z.strictObject({
    key: functionNameSchema,
    titleKey: i18nKeySchema,
    entity: z.enum(QUERY_FUNCTION_ENTITIES),
    args: z
        .array(z.strictObject({ name: fieldNameSchema, type: z.enum(QUERY_FUNCTION_ARG_TYPES) }))
        .max(MAX_QUERY_FUNCTION_ARGS)
        .default([]),
    fn: functionNameSchema,
});

const reportTypeSchema = z.strictObject({
    key: kebabNameSchema,
    titleKey: i18nKeySchema,
    descriptionKey: i18nKeySchema,
    icon: z.string().min(1).max(64),
    view: kebabNameSchema,
});

const exportFormatSchema = z.strictObject({
    key: kebabNameSchema,
    titleKey: i18nKeySchema,
    extension: z.enum(EXPORT_EXTENSIONS),
    mimeType: z.string().min(1).max(120),
    sources: z.array(z.enum(EXPORT_SOURCES)).min(1).max(EXPORT_SOURCES.length),
    fn: functionNameSchema,
});

export const queryManifestFields = {
    queryFunctions: z.array(queryFunctionSchema).max(MAX_QUERY_FUNCTIONS).default([]),
    reportTypes: z.array(reportTypeSchema).max(MAX_REPORT_TYPES).default([]),
    exportFormats: z.array(exportFormatSchema).max(MAX_EXPORT_FORMATS).default([]),
};

export type QueryFunctionDeclaration = z.infer<typeof queryFunctionSchema>;
export type ReportTypeDeclaration = z.infer<typeof reportTypeSchema>;
export type ExportFormatDeclaration = z.infer<typeof exportFormatSchema>;
