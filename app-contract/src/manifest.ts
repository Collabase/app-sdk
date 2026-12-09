import { z } from "zod";

import {
    appIdSchema,
    fieldNameSchema,
    functionNameSchema,
    hostSchema,
    i18nKeySchema,
    kebabNameSchema,
    semverSchema,
    slugSchema,
} from "./ids";
import { locationManifestFields } from "./locations";
import { clientManifestFields } from "./manifest-clients";
import { integrationManifestFields } from "./manifest-integrations";
import { jobManifestFields } from "./manifest-jobs";
import { queryManifestFields } from "./manifest-queries";
import { MANIFEST_FORMAT_VERSION } from "./platform";
import { APP_CAPABILITIES } from "./scopes";
import { settingsSchemaSchema } from "./settings-schema";

const MAX_SCOPE_AREAS = 30;
const MAX_HOSTS = 20;
const MAX_PAGES = 20;
const MAX_COLLECTIONS = 20;
const MAX_COLLECTION_FIELDS = 40;
export const MAX_SEARCHABLE_FIELDS = 5;
const MAX_FUNCTIONS = 50;

export const COLLECTION_FIELD_TYPES = ["text", "number", "date", "boolean", "json"] as const;

const permissionsSchema = z.strictObject({
    reads: z.array(z.string()).max(MAX_SCOPE_AREAS).default([]),
    writes: z.array(z.string()).max(MAX_SCOPE_AREAS).default([]),
    sendsToAi: z.boolean().default(false),
    capabilities: z.array(z.enum(APP_CAPABILITIES)).default([]),
    hosts: z.array(hostSchema).max(MAX_HOSTS).default([]),
    aiBackground: z.boolean().default(false),
});

const pageSchema = z.strictObject({
    key: kebabNameSchema,
    title: i18nKeySchema,
    icon: z.string().min(1).max(64),
    group: i18nKeySchema.optional(),
    weight: z.number().int().min(0).max(999).default(100),
});

const collectionFieldSchema = z.strictObject({
    name: fieldNameSchema,
    type: z.enum(COLLECTION_FIELD_TYPES),
    indexed: z.boolean().optional(),
    searchable: z.boolean().optional(),
});

const collectionSchema = z.strictObject({
    name: kebabNameSchema,
    fields: z.array(collectionFieldSchema).max(MAX_COLLECTION_FIELDS),
    searchable: z.strictObject({ title: fieldNameSchema, text: fieldNameSchema.optional() }).optional(),
});

/** Strict and without `.refine` or `.transform`, so later plans can extend it. Cross-field checks live in `manifestIssues`. */
export const manifestSchema = z
    .strictObject({
        platformVersion: z.literal(MANIFEST_FORMAT_VERSION),
        id: appIdSchema,
        slug: slugSchema,
        version: semverSchema,
        platform: z.string().min(1).max(64),
        vendor: z.strictObject({
            name: z.string().min(1).max(80),
            url: z.url({ protocol: /^https$/ }).optional(),
        }),
        name: i18nKeySchema,
        summary: i18nKeySchema,
        description: i18nKeySchema.optional(),
        permissions: permissionsSchema.default({
            reads: [],
            writes: [],
            sendsToAi: false,
            capabilities: [],
            hosts: [],
            aiBackground: false,
        }),
        pages: z.array(pageSchema).max(MAX_PAGES).default([]),
        settings: z
            .strictObject({
                global: settingsSchemaSchema.optional(),
                space: settingsSchemaSchema.optional(),
                project: settingsSchemaSchema.optional(),
            })
            .optional(),
        collections: z.array(collectionSchema).max(MAX_COLLECTIONS).default([]),
        functions: z.array(functionNameSchema).max(MAX_FUNCTIONS).default([]),
    })
    .extend(clientManifestFields)
    .extend(integrationManifestFields)
    .extend(locationManifestFields)
    .extend(queryManifestFields)
    .extend(jobManifestFields);

export type AppManifestV1 = z.infer<typeof manifestSchema>;
export type AppManifestCollection = AppManifestV1["collections"][number];
