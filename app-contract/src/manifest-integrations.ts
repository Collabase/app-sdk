import { z } from "zod";

import { i18nKeySchema, kebabNameSchema } from "./ids";
import { MAX_ENDPOINT_BYTES } from "./manifest-clients";
import { settingsSchemaSchema } from "./settings-schema";

export const EVENT_CATALOG_V1 = [
    "collabase.task.created",
    "collabase.task.assigned",
    "collabase.task.status_changed",
    "collabase.page.created",
    "collabase.page.updated",
    "collabase.page.deleted",
    "collabase.comment.created",
    "collabase.user.anonymized",
] as const;
export const TRIGGER_ENTITY_KINDS = ["TASK", "PAGE", "PROJECT", "SPACE", "COMMENT"] as const;
export const GADGET_SIZES = ["small", "medium", "large"] as const;

export const MAX_TASK_PANELS = 5;
export const MAX_GADGETS = 10;
export const MAX_EVENT_SUBSCRIPTIONS = 20;
export const MAX_TRIGGERS = 20;
export const MAX_ACTIONS = 30;
export const MAX_WEBHOOKS = 10;
export const MAX_FILTER_VALUES = 50;

const taskTypesSchema = z.array(z.string().min(1).max(40)).max(MAX_FILTER_VALUES);

const taskPanelSchema = z.strictObject({
    key: kebabNameSchema,
    title: i18nKeySchema,
    icon: z.string().min(1).max(64),
    weight: z.number().int().min(0).max(999).default(100),
    when: z.strictObject({ taskTypes: taskTypesSchema.min(1) }).optional(),
});

const gadgetSchema = z.strictObject({
    key: kebabNameSchema,
    title: i18nKeySchema,
    description: i18nKeySchema.optional(),
    size: z.enum(GADGET_SIZES).default("medium"),
    config: settingsSchemaSchema.optional(),
});

const eventSubscriptionSchema = z.strictObject({
    type: z.enum(EVENT_CATALOG_V1),
    filter: z
        .strictObject({
            projectKeys: z.array(z.string().min(1).max(20)).max(MAX_FILTER_VALUES).optional(),
            taskTypes: taskTypesSchema.optional(),
        })
        .optional(),
});

const triggerSchema = z.strictObject({
    key: kebabNameSchema,
    title: i18nKeySchema,
    description: i18nKeySchema.optional(),
    output: settingsSchemaSchema,
    entity: z.strictObject({ kind: z.enum(TRIGGER_ENTITY_KINDS), idKey: z.string().optional() }).optional(),
});

const actionSchema = z.strictObject({
    key: kebabNameSchema,
    title: i18nKeySchema,
    description: i18nKeySchema.optional(),
    input: settingsSchemaSchema,
    output: settingsSchemaSchema.optional(),
});

const webhookSchema = z.strictObject({
    key: kebabNameSchema,
    maxBytes: z.number().int().min(1).max(MAX_ENDPOINT_BYTES).default(MAX_ENDPOINT_BYTES),
});

export const integrationManifestFields = {
    taskPanels: z.array(taskPanelSchema).max(MAX_TASK_PANELS).default([]),
    gadgets: z.array(gadgetSchema).max(MAX_GADGETS).default([]),
    events: z.array(eventSubscriptionSchema).max(MAX_EVENT_SUBSCRIPTIONS).default([]),
    triggers: z.array(triggerSchema).max(MAX_TRIGGERS).default([]),
    actions: z.array(actionSchema).max(MAX_ACTIONS).default([]),
    webhooks: z.array(webhookSchema).max(MAX_WEBHOOKS).default([]),
};

export type AppEventType = (typeof EVENT_CATALOG_V1)[number];
export type TaskPanel = z.infer<typeof taskPanelSchema>;
export type Gadget = z.infer<typeof gadgetSchema>;
export type EventSubscription = z.infer<typeof eventSubscriptionSchema>;
export type AppTrigger = z.infer<typeof triggerSchema>;
export type AppAction = z.infer<typeof actionSchema>;
export type AppWebhook = z.infer<typeof webhookSchema>;
