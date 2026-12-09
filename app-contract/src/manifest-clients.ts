import { z } from "zod";

import { FIELD_NAME_PATTERN, FUNCTION_NAME_PATTERN, functionNameSchema, kebabNameSchema } from "./ids";

export const CLIENT_KINDS = ["desktop", "agent"] as const;
export const FILE_BINDINGS = ["none", "entity"] as const;

export const MAX_CLIENTS = 5;
export const MAX_CLIENT_ENDPOINTS = 50;
export const MAX_FILE_COLLECTIONS = 20;
export const MAX_MCP_TOOLS = 30;
export const MAX_AI_CONTEXTS = 10;
export const MAX_CLIENT_ID_LENGTH = 2048;
export const MAX_ENDPOINT_BYTES = 262144;
export const MAX_WAIT_SECONDS = 20;
export const MAX_COLLECTION_BYTES = 524288000;
export const MAX_CONTENT_TYPES = 20;
export const MAX_RETENTION_DAYS = 3650;
export const MAX_MCP_TOOL_NAME_LENGTH = 40;
export const MAX_MCP_DESCRIPTION_LENGTH = 500;
export const MAX_INPUT_SCHEMA_BYTES = 16384;
export const MAX_AI_CONTEXT_DESCRIPTION_LENGTH = 200;
export const MAX_QUALIFIED_TOOL_NAME_LENGTH = 64;

const CONTENT_TYPE_PATTERN = /^[a-z0-9.+-]+\/(\*|[a-z0-9.+-]+)$/;
const MCP_TOOL_NAME_PATTERN = /^[A-Za-z0-9_-]+$/;

const clientKindSchema = z.enum(CLIENT_KINDS);

export const clientDeclarationSchema = z.strictObject({
    clientId: z.url({ protocol: /^https$/ }).max(MAX_CLIENT_ID_LENGTH),
    kinds: z
        .array(clientKindSchema)
        .min(1)
        .refine((kinds) => new Set(kinds).size === kinds.length, { message: "Duplicate client kind" }),
});

export const clientEndpointSchema = z.strictObject({
    name: z.string().regex(FUNCTION_NAME_PATTERN),
    function: functionNameSchema,
    clientKinds: z.array(clientKindSchema).min(1),
    maxBytes: z.number().int().min(1).max(MAX_ENDPOINT_BYTES).default(MAX_ENDPOINT_BYTES),
    waitSeconds: z.number().int().min(0).max(MAX_WAIT_SECONDS).default(0),
});

export const fileCollectionSchema = z.strictObject({
    name: kebabNameSchema,
    maxBytes: z.number().int().min(1).max(MAX_COLLECTION_BYTES),
    contentTypes: z.array(z.string().regex(CONTENT_TYPE_PATTERN)).min(1).max(MAX_CONTENT_TYPES),
    binding: z.enum(FILE_BINDINGS).default("none"),
    retentionDays: z.number().int().min(1).max(MAX_RETENTION_DAYS).optional(),
});

const inputSchemaSchema = z
    .record(z.string(), z.json())
    .refine((schema) => schema.type === "object", { message: 'Must have type "object"' })
    .refine((schema) => new TextEncoder().encode(JSON.stringify(schema)).length <= MAX_INPUT_SCHEMA_BYTES, {
        message: `At most ${MAX_INPUT_SCHEMA_BYTES} bytes as JSON`,
    });

export const mcpToolSchema = z.strictObject({
    name: z
        .string()
        .min(1)
        .max(MAX_MCP_TOOL_NAME_LENGTH)
        .regex(MCP_TOOL_NAME_PATTERN)
        .refine((name) => !name.includes("__"), { message: "Must not contain __" }),
    description: z.string().min(1).max(MAX_MCP_DESCRIPTION_LENGTH),
    inputSchema: inputSchemaSchema,
    write: z.boolean().default(false),
    function: functionNameSchema,
    applyFunction: functionNameSchema.optional(),
    undoFunction: functionNameSchema.optional(),
});

export const aiContextSchema = z.strictObject({
    name: z.string().regex(FIELD_NAME_PATTERN),
    function: functionNameSchema,
    description: z.string().min(1).max(MAX_AI_CONTEXT_DESCRIPTION_LENGTH),
});

export const clientManifestFields = {
    clients: z.array(clientDeclarationSchema).max(MAX_CLIENTS).default([]),
    clientEndpoints: z.array(clientEndpointSchema).max(MAX_CLIENT_ENDPOINTS).default([]),
    fileCollections: z.array(fileCollectionSchema).max(MAX_FILE_COLLECTIONS).default([]),
    mcpTools: z.array(mcpToolSchema).max(MAX_MCP_TOOLS).default([]),
    aiContext: z.array(aiContextSchema).max(MAX_AI_CONTEXTS).default([]),
};

export type ClientKind = z.infer<typeof clientKindSchema>;
export type ClientDeclaration = z.infer<typeof clientDeclarationSchema>;
export type ClientEndpoint = z.infer<typeof clientEndpointSchema>;
export type FileCollection = z.infer<typeof fileCollectionSchema>;
export type McpTool = z.infer<typeof mcpToolSchema>;
export type AiContextProvider = z.infer<typeof aiContextSchema>;
