import type { AppManifestV1 } from "@getcollabase/app-contract";

import type { AreaRead } from "./area-files";
import type { Finding } from "./finding";
import type { LocationFindings } from "./location-checks";
import { lineOf, type SourceFile } from "./sources";

const INDEX_FILE = "src/index.ts";
const DEFINED_FUNCTION =
    /export\s+const\s+(\w+)\s*(?::[^=]+)?=\s*(defineServerFunction|defineMenuItem|defineQueryFunction|defineExportFormat)\b/g;
const DEFINE_REPORT = /\bdefineReportType\(\s*\{[^}]*?\bkey:\s*["']([^"']*)["']/g;

type Defined = { name: string; helper: string; file: string; line: number };

function definedFunctions(files: readonly SourceFile[]): Defined[] {
    return files.flatMap((file) =>
        [...file.text.matchAll(DEFINED_FUNCTION)].map((call) => ({
            name: call[1] ?? "",
            helper: call[2] ?? "",
            file: file.path,
            line: lineOf(file.text, call.index),
        })),
    );
}

type Declaration = { fn: string; helper: string; noun: string };

function functionWarnings(declarations: readonly Declaration[], defined: readonly Defined[]): Finding[] {
    const warnings: Finding[] = [];
    const declared = new Set(declarations.map((entry) => entry.fn));

    for (const entry of declarations) {
        const found = defined.find((candidate) => candidate.name === entry.fn);
        if (!found) continue;
        if (found.helper !== entry.helper)
            warnings.push({
                file: found.file,
                line: found.line,
                message: `The function ${entry.fn} serves a ${entry.noun} but is built with ${found.helper}; use ${entry.helper} so its arguments and answer are typed.`,
            });
    }
    for (const entry of defined) {
        const wanted = entry.helper === "defineQueryFunction" || entry.helper === "defineExportFormat";
        if (wanted && !declared.has(entry.name))
            warnings.push({
                file: entry.file,
                line: entry.line,
                message: `The function ${entry.name} is built with ${entry.helper} but no ${
                    entry.helper === "defineQueryFunction" ? "src/query-functions" : "src/export-formats"
                } file names it as its "fn".`,
            });
    }
    return warnings;
}

function reportFindings(manifest: AppManifestV1, files: readonly SourceFile[], areas: AreaRead): LocationFindings {
    const errors: Finding[] = [];
    const warnings: Finding[] = [];
    const index = files.find((file) => file.path === INDEX_FILE);
    const views = new Set(manifest.reportTypes.map((report) => report.view));

    manifest.reportTypes.forEach((report, position) => {
        if (index && !index.text.includes(`/pages/${report.view}`))
            warnings.push({
                file: areas.files.reportTypes?.[position] ?? "manifest",
                message: `The view "${report.view}" is not imported in ${INDEX_FILE}, so the report stays empty.`,
            });
    });
    for (const file of files) {
        for (const call of file.text.matchAll(DEFINE_REPORT)) {
            const key = call[1] ?? "";
            if (views.has(key)) continue;
            errors.push({
                file: file.path,
                line: lineOf(file.text, call.index),
                message: `The report view "${key}" is not the view of any report type: add src/report-types/<key>.json with "view": "${key}".`,
            });
        }
    }
    return { errors, warnings };
}

/** Checks the code behind query functions, report types and export formats; the contract checks the references. */
export function checkExtensions(
    manifest: AppManifestV1,
    files: readonly SourceFile[],
    areas: AreaRead,
): LocationFindings {
    const declarations: Declaration[] = [
        ...manifest.queryFunctions.map((entry) => ({
            fn: entry.fn,
            helper: "defineQueryFunction",
            noun: "query function",
        })),
        ...manifest.exportFormats.map((entry) => ({
            fn: entry.fn,
            helper: "defineExportFormat",
            noun: "export format",
        })),
    ];
    const reports = reportFindings(manifest, files, areas);
    return {
        errors: reports.errors,
        warnings: [...functionWarnings(declarations, definedFunctions(files)), ...reports.warnings],
    };
}
