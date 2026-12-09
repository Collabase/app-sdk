import { z } from "zod";

import { appIdSchema, functionNameSchema, hostSchema } from "./ids";

export const APP_INVOKE_ARGS_MAX_BYTES = 262144;
export const BUNDLE_BASE64_MAX_LENGTH = 27962028;
export const BUNDLE_LICENCES_MAX = 2000;
export const INVOKE_MESSAGE_MAX_LENGTH = 500;

export const APP_INVOKE_ERROR_CODES = [
    "TIMEOUT",
    "MEMORY",
    "THROWN",
    "EGRESS_DENIED",
    "NOT_DECLARED",
    "BUSY",
    "UNAVAILABLE",
    "BUNDLE_MISSING",
] as const;

export type AppInvokeErrorCode = (typeof APP_INVOKE_ERROR_CODES)[number];

/** JSON that stays within the size limit of an invoke argument, measured in bytes of its JSON form. */
export const jsonArgsSchema = z
    .json()
    .refine((value) => new TextEncoder().encode(JSON.stringify(value)).length <= APP_INVOKE_ARGS_MAX_BYTES, {
        message: `must not exceed ${APP_INVOKE_ARGS_MAX_BYTES} bytes as JSON`,
    });

const sha256Schema = z.string().regex(/^[0-9a-f]{64}$/);

export const appInvokeSchema = z.strictObject({
    appId: appIdSchema,
    bundleHash: sha256Schema,
    fn: functionNameSchema,
    args: jsonArgsSchema,
    context: z.strictObject({
        userId: z.string(),
        locale: z.string(),
        spaceId: z.string().optional(),
        /** Areas of `/api/v1` the consented scopes reach; the SDK exposes a client per area listed here. */
        scopeAreas: z.array(z.string().min(1).max(64)).max(64).optional(),
    }),
    token: z.string().min(1).max(4096),
    consentedHosts: z.array(hostSchema).max(20),
    limits: z.strictObject({
        timeoutMs: z.number().int().min(100).max(10000),
        memoryMb: z.number().int().min(16).max(128),
    }),
});

export type AppInvoke = z.infer<typeof appInvokeSchema>;

export const appInvokeResultSchema = z.discriminatedUnion("ok", [
    z.strictObject({ ok: z.literal(true), value: z.json() }),
    z.strictObject({
        ok: z.literal(false),
        code: z.enum(APP_INVOKE_ERROR_CODES),
        message: z.string().max(INVOKE_MESSAGE_MAX_LENGTH).optional(),
    }),
]);

export type AppInvokeResult = z.infer<typeof appInvokeResultSchema>;

export const bundlePushSchema = z.strictObject({
    appId: appIdSchema,
    sha256: sha256Schema,
    bundleBase64: z
        .string()
        .max(BUNDLE_BASE64_MAX_LENGTH)
        .regex(/^[A-Za-z0-9+/]*={0,2}$/),
    licences: z
        .array(z.strictObject({ name: z.string(), version: z.string(), licence: z.string() }))
        .max(BUNDLE_LICENCES_MAX),
});

export type BundlePush = z.infer<typeof bundlePushSchema>;
