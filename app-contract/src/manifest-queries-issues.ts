import { isExportPair } from "./export-types";
import { duplicates } from "./issues";
import type { ManifestIssue } from "./issues";
import type { AppManifestV1 } from "./manifest";

function targetIssues(manifest: AppManifestV1): ManifestIssue[] {
    const functions = new Set(manifest.functions);
    const pageKeys = new Set(manifest.pages.map((page) => page.key));
    const issues: ManifestIssue[] = [];
    manifest.queryFunctions.forEach((entry, index) => {
        if (!functions.has(entry.fn)) {
            issues.push({ path: `queryFunctions.${index}.fn`, message: `No function named ${entry.fn} is declared` });
        }
    });
    manifest.exportFormats.forEach((entry, index) => {
        if (!functions.has(entry.fn)) {
            issues.push({ path: `exportFormats.${index}.fn`, message: `No function named ${entry.fn} is declared` });
        }
        if (!isExportPair(entry.extension, entry.mimeType)) {
            issues.push({
                path: `exportFormats.${index}.mimeType`,
                message: `The MIME type does not belong to .${entry.extension}`,
            });
        }
    });
    manifest.reportTypes.forEach((entry, index) => {
        if (!pageKeys.has(entry.view)) {
            issues.push({ path: `reportTypes.${index}.view`, message: `No page named ${entry.view} is declared` });
        }
    });
    return issues;
}

function duplicateIssues(manifest: AppManifestV1): ManifestIssue[] {
    const issues: ManifestIssue[] = [];
    for (const index of duplicates(manifest.queryFunctions.map((entry) => entry.key))) {
        issues.push({ path: `queryFunctions.${index}.key`, message: "Duplicate query function key" });
    }
    for (const index of duplicates(manifest.reportTypes.map((entry) => entry.key))) {
        issues.push({ path: `reportTypes.${index}.key`, message: "Duplicate report type key" });
    }
    for (const index of duplicates(manifest.exportFormats.map((entry) => entry.key))) {
        issues.push({ path: `exportFormats.${index}.key`, message: "Duplicate export format key" });
    }
    manifest.queryFunctions.forEach((entry, index) => {
        for (const argIndex of duplicates(entry.args.map((arg) => arg.name))) {
            issues.push({ path: `queryFunctions.${index}.args.${argIndex}.name`, message: "Duplicate argument name" });
        }
    });
    return issues;
}

/** The checks of the query, report and export fields that span several fields; shapes are the job of `queryManifestFields`. */
export function queryManifestIssues(manifest: AppManifestV1): ManifestIssue[] {
    return [...duplicateIssues(manifest), ...targetIssues(manifest)];
}
