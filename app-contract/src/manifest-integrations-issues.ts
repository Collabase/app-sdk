import { duplicates } from "./issues";
import type { ManifestIssue } from "./issues";
import type { AppManifestV1 } from "./manifest";
import type { AppSettingsSchema } from "./settings-schema";

function duplicateIssues(values: readonly string[], base: string, key: string, message: string): ManifestIssue[] {
    return duplicates(values).map((index) => ({ path: `${base}.${index}.${key}`, message }));
}

function secretIssues(schema: AppSettingsSchema | undefined, base: string): ManifestIssue[] {
    if (schema === undefined) return [];
    return Object.entries(schema.properties).flatMap(([name, property]) =>
        "format" in property
            ? [{ path: `${base}.properties.${name}`, message: "A secret belongs in the settings, not in a payload" }]
            : [],
    );
}

function triggerIssues(manifest: AppManifestV1): ManifestIssue[] {
    const issues: ManifestIssue[] = [];
    manifest.triggers.forEach((trigger, index) => {
        const base = `triggers.${index}`;
        issues.push(...secretIssues(trigger.output, `${base}.output`));
        const idKey = trigger.entity?.idKey;
        if (idKey === undefined) return;
        const property = trigger.output.properties[idKey];
        if (property === undefined || property.type !== "string") {
            issues.push({
                path: `${base}.entity.idKey`,
                message: "Must name a string property of output",
            });
        }
    });
    return issues;
}

function requiredFunction(manifest: AppManifestV1, used: boolean, name: string, path: string): ManifestIssue[] {
    if (!used || manifest.functions.includes(name)) return [];
    return [{ path, message: `Function ${name} is not declared in functions` }];
}

function aiBackgroundIssues(manifest: AppManifestV1): ManifestIssue[] {
    const { aiBackground, capabilities, sendsToAi } = manifest.permissions;
    if (!aiBackground) return [];
    if (capabilities.includes("ai") && sendsToAi) return [];
    return [
        {
            path: "permissions.aiBackground",
            message: "Needs the capability ai and sendsToAi set to true",
        },
    ];
}

/** The checks of the integration fields that span several fields; field shapes are the job of `integrationManifestFields`. */
export function integrationManifestIssues(manifest: AppManifestV1): ManifestIssue[] {
    const issues: ManifestIssue[] = [
        ...duplicateIssues(
            manifest.taskPanels.map((panel) => panel.key),
            "taskPanels",
            "key",
            "Duplicate panel key",
        ),
        ...duplicateIssues(
            manifest.gadgets.map((gadget) => gadget.key),
            "gadgets",
            "key",
            "Duplicate gadget key",
        ),
        ...duplicateIssues(
            manifest.events.map((event) => event.type),
            "events",
            "type",
            "Duplicate event type",
        ),
        ...duplicateIssues(
            manifest.triggers.map((trigger) => trigger.key),
            "triggers",
            "key",
            "Duplicate trigger key",
        ),
        ...duplicateIssues(
            manifest.actions.map((action) => action.key),
            "actions",
            "key",
            "Duplicate action key",
        ),
        ...duplicateIssues(
            manifest.webhooks.map((webhook) => webhook.key),
            "webhooks",
            "key",
            "Duplicate webhook key",
        ),
        ...triggerIssues(manifest),
    ];
    manifest.actions.forEach((action, index) => {
        issues.push(...secretIssues(action.input, `actions.${index}.input`));
        issues.push(...secretIssues(action.output, `actions.${index}.output`));
    });
    issues.push(
        ...requiredFunction(manifest, manifest.actions.length > 0, "onAction", "actions"),
        ...requiredFunction(manifest, manifest.events.length > 0, "onEvent", "events"),
        ...requiredFunction(manifest, manifest.webhooks.length > 0, "onWebhook", "webhooks"),
        ...aiBackgroundIssues(manifest),
    );
    return issues;
}
