import { z } from "zod";

import { appContextSchema } from "./context";
import { APP_INVOKE_ERROR_CODES, INVOKE_MESSAGE_MAX_LENGTH, jsonArgsSchema } from "./protocol";
import { signalTopicSchema, watchTopicSchema, watchTopicsSchema } from "./watch";

export const BRIDGE_ERROR_CODES = [...APP_INVOKE_ERROR_CODES, "INVALID_REQUEST", "DENIED"] as const;
export type BridgeErrorCode = (typeof BRIDGE_ERROR_CODES)[number];

export const WORKER_URL_PREFIX = "/api/apps/";
const PATH_MAX_LENGTH = 2048;

export const initPortMessageSchema = z.strictObject({
    type: z.literal("init-port"),
    workerUrl: z.string().max(PATH_MAX_LENGTH).startsWith(WORKER_URL_PREFIX),
});

const requestIdSchema = z.string().min(1).max(64);

const responseSchema = z.discriminatedUnion("ok", [
    z.strictObject({
        type: z.literal("response"),
        id: requestIdSchema,
        ok: z.literal(true),
        value: z.json().optional(),
    }),
    z.strictObject({
        type: z.literal("response"),
        id: requestIdSchema,
        ok: z.literal(false),
        code: z.enum(BRIDGE_ERROR_CODES),
        message: z.string().max(INVOKE_MESSAGE_MAX_LENGTH).optional(),
    }),
]);

const remoteSchema = z.strictObject({ type: z.literal("remote"), payload: z.unknown() });

export const hostToAppMessageSchema = z.discriminatedUnion("type", [
    z.strictObject({ type: z.literal("init"), platformVersion: z.string(), context: appContextSchema }),
    responseSchema,
    z.strictObject({ type: z.literal("versionChanged"), version: z.string() }),
    z.strictObject({ type: z.literal("changed"), topic: watchTopicSchema }),
    z.strictObject({ type: z.literal("signal"), topic: signalTopicSchema }),
    remoteSchema,
]);

const request = z.literal("request");

export const appRequestSchema = z.discriminatedUnion("method", [
    z.strictObject({
        type: request,
        id: requestIdSchema,
        method: z.literal("invoke"),
        params: z.strictObject({ fn: z.string(), args: jsonArgsSchema }),
    }),
    z.strictObject({
        type: request,
        id: requestIdSchema,
        method: z.literal("navigate"),
        params: z.strictObject({ to: z.string().max(PATH_MAX_LENGTH).startsWith("/") }),
    }),
    z.strictObject({
        type: request,
        id: requestIdSchema,
        method: z.literal("toast"),
        params: z.strictObject({
            message: z.string().max(500),
            tone: z.enum(["info", "success", "error"]).optional(),
        }),
    }),
    z.strictObject({
        type: request,
        id: requestIdSchema,
        method: z.literal("confirm"),
        params: z.strictObject({
            title: z.string().max(200),
            message: z.string().max(1000).optional(),
            confirmLabel: z.string().max(60).optional(),
            tone: z.enum(["default", "danger"]).optional(),
        }),
    }),
    z.strictObject({
        type: request,
        id: requestIdSchema,
        method: z.literal("alert"),
        params: z.strictObject({ title: z.string().max(200), message: z.string().max(1000).optional() }),
    }),
    z.strictObject({ type: request, id: requestIdSchema, method: z.literal("getContext"), params: z.strictObject({}) }),
    z.strictObject({
        type: request,
        id: requestIdSchema,
        method: z.literal("watch"),
        params: z.strictObject({ topics: watchTopicsSchema }),
    }),
]);

export const appToHostMessageSchema = z.discriminatedUnion("type", [
    z.strictObject({ type: z.literal("ready") }),
    remoteSchema,
    appRequestSchema,
]);

export type InitPortMessage = z.infer<typeof initPortMessageSchema>;
export type HostToAppMessage = z.infer<typeof hostToAppMessageSchema>;
export type AppRequest = z.infer<typeof appRequestSchema>;
export type AppToHostMessage = z.infer<typeof appToHostMessageSchema>;
