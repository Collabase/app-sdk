import { functionNameSchema, kebabNameSchema } from "@getcollabase/app-contract";

import type { Finding } from "./finding";
import { lineOf, type SourceFile } from "./sources";

export type PageEntry = { key: string; file: string };
export type FunctionEntry = { name: string; file: string };
export type Entries = { pages: PageEntry[]; functions: FunctionEntry[]; errors: Finding[] };

const PAGE_FILE = /^src\/pages\/(?:([^/]+)\/page|([^/]+))\.tsx$/;
const FUNCTION_FILE = /^src\/(?:server\.ts|functions\/[^/]+\.server\.ts)$/;
const DEFINE_PAGE = /define(?:Page|ReportType)\(\s*\{[^}]*?\bkey:\s*["']([^"']*)["']/g;
const DEFINE_FUNCTION =
    /export\s+const\s+(\w+)\s*(?::[^=]+)?=\s*(?:defineServerFunction|defineMenuItem|defineQueryFunction|defineExportFormat)\b/g;

function pageEntries(file: SourceFile): { pages: PageEntry[]; errors: Finding[] } {
    const match = PAGE_FILE.exec(file.path);
    if (!match) return { pages: [], errors: [] };
    const folderKey = match[1] ?? match[2];
    const defined = [...file.text.matchAll(DEFINE_PAGE)];
    if (defined.length === 0) {
        return { pages: [], errors: [{ file: file.path, message: "The page has no definePage call with a key." }] };
    }
    const pages: PageEntry[] = [];
    const errors: Finding[] = [];
    for (const call of defined) {
        const key = call[1] ?? "";
        const line = lineOf(file.text, call.index);
        if (!kebabNameSchema.safeParse(key).success) {
            errors.push({
                file: file.path,
                line,
                message: `The page key "${key}" must be lowercase words joined by hyphens.`,
            });
            continue;
        }
        if (key !== folderKey) {
            errors.push({
                file: file.path,
                line,
                message: `The page key "${key}" must match its location "${folderKey}".`,
            });
            continue;
        }
        pages.push({ key, file: file.path });
    }
    return { pages, errors };
}

function functionEntries(file: SourceFile): { functions: FunctionEntry[]; errors: Finding[] } {
    if (!FUNCTION_FILE.test(file.path)) return { functions: [], errors: [] };
    const functions: FunctionEntry[] = [];
    const errors: Finding[] = [];
    for (const call of file.text.matchAll(DEFINE_FUNCTION)) {
        const name = call[1] ?? "";
        if (functionNameSchema.safeParse(name).success) functions.push({ name, file: file.path });
        else
            errors.push({
                file: file.path,
                line: lineOf(file.text, call.index),
                message: `The function name "${name}" must start with a lowercase letter and hold only letters and digits.`,
            });
    }
    return { functions, errors };
}

/** Finds the pages and server functions an app declares in code; nothing is executed. */
export function readEntries(files: readonly SourceFile[]): Entries {
    const parts = files.map((file) => ({ page: pageEntries(file), fn: functionEntries(file) }));
    return {
        pages: parts.flatMap((part) => part.page.pages),
        functions: parts.flatMap((part) => part.fn.functions),
        errors: parts.flatMap((part) => [...part.page.errors, ...part.fn.errors]),
    };
}
