import { duplicates } from "./issues";
import type { ManifestIssue } from "./issues";
import { MAX_SEARCHABLE_FIELDS, manifestSchema } from "./manifest";
import type { AppManifestCollection, AppManifestV1 } from "./manifest";
import { locationManifestIssues } from "./locations-issues";
import { clientManifestIssues } from "./manifest-clients-issues";
import { integrationManifestIssues } from "./manifest-integrations-issues";
import { jobManifestIssues } from "./manifest-jobs";
import { queryManifestIssues } from "./manifest-queries-issues";
import { allowsLevel } from "./scopes";

export type { ManifestIssue };

export type ParseManifestResult = { ok: true; manifest: AppManifestV1 } | { ok: false; issues: ManifestIssue[] };

const MAX_INDEXED_TEXT = 4;
const MAX_INDEXED_ORDERED = 2;

function collectionIssues(collection: AppManifestCollection, base: string): ManifestIssue[] {
    const issues: ManifestIssue[] = [];
    for (const index of duplicates(collection.fields.map((field) => field.name))) {
        issues.push({ path: `${base}.fields.${index}.name`, message: "Duplicate field name" });
    }
    collection.fields.forEach((field, index) => {
        if (field.indexed && (field.type === "boolean" || field.type === "json")) {
            issues.push({
                path: `${base}.fields.${index}.indexed`,
                message: `A ${field.type} field cannot be indexed`,
            });
        }
    });
    const indexed = collection.fields.filter((field) => field.indexed);
    if (indexed.filter((field) => field.type === "text").length > MAX_INDEXED_TEXT) {
        issues.push({ path: `${base}.fields`, message: `At most ${MAX_INDEXED_TEXT} indexed text fields` });
    }
    const ordered = indexed.filter((field) => field.type === "number" || field.type === "date");
    if (ordered.length > MAX_INDEXED_ORDERED) {
        issues.push({
            path: `${base}.fields`,
            message: `At most ${MAX_INDEXED_ORDERED} indexed number or date fields`,
        });
    }
    collection.fields.forEach((field, index) => {
        if (field.searchable && field.type !== "text") {
            issues.push({ path: `${base}.fields.${index}.searchable`, message: "Only a text field can be searchable" });
        }
    });
    if (collection.fields.filter((field) => field.searchable).length > MAX_SEARCHABLE_FIELDS) {
        issues.push({ path: `${base}.fields`, message: `At most ${MAX_SEARCHABLE_FIELDS} searchable fields` });
    }
    const types = new Map(collection.fields.map((field) => [field.name, field.type]));
    const firstIndexedText = collection.fields.find((field) => field.indexed && field.type === "text");
    const titleName = collection.searchable?.title;
    if (titleName !== undefined && types.get(titleName) === "text" && titleName !== firstIndexedText?.name) {
        issues.push({
            path: `${base}.searchable.title`,
            message: "The title must be the first indexed text field of the collection",
        });
    }
    for (const key of ["title", "text"] as const) {
        const name = collection.searchable?.[key];
        if (name !== undefined && types.get(name) !== "text") {
            issues.push({ path: `${base}.searchable.${key}`, message: "Must name a text field of the collection" });
        }
    }
    return issues;
}

/** The checks that span several fields; field shapes are the job of `manifestSchema`. */
export function manifestIssues(manifest: AppManifestV1): ManifestIssue[] {
    const issues: ManifestIssue[] = [];
    for (const index of duplicates(manifest.pages.map((page) => page.key))) {
        issues.push({ path: `pages.${index}.key`, message: "Duplicate page key" });
    }
    for (const index of duplicates(manifest.collections.map((collection) => collection.name))) {
        issues.push({ path: `collections.${index}.name`, message: "Duplicate collection name" });
    }
    for (const index of duplicates(manifest.functions)) {
        issues.push({ path: `functions.${index}`, message: "Duplicate function name" });
    }
    manifest.collections.forEach((collection, index) => {
        issues.push(...collectionIssues(collection, `collections.${index}`));
    });
    manifest.permissions.reads.forEach((area, index) => {
        if (!allowsLevel(area, "read")) {
            issues.push({ path: `permissions.reads.${index}`, message: `Area ${area} cannot be read by an app` });
        }
    });
    manifest.permissions.writes.forEach((area, index) => {
        if (!allowsLevel(area, "write")) {
            issues.push({ path: `permissions.writes.${index}`, message: `Area ${area} cannot be written by an app` });
        }
    });
    return issues;
}

export function parseManifest(input: unknown): ParseManifestResult {
    const parsed = manifestSchema.safeParse(input);
    if (!parsed.success) {
        const issues = parsed.error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }));
        return { ok: false, issues };
    }
    const issues = [
        ...manifestIssues(parsed.data),
        ...clientManifestIssues(parsed.data),
        ...integrationManifestIssues(parsed.data),
        ...locationManifestIssues(parsed.data),
        ...queryManifestIssues(parsed.data),
        ...jobManifestIssues(parsed.data),
    ];
    if (issues.length > 0) return { ok: false, issues };
    return { ok: true, manifest: parsed.data };
}
