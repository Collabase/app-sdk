import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { z } from "zod";

import type { Finding } from "./finding";

export const DEFAULT_PLATFORM_RANGE = "^1.0.0";
export const DEFAULT_PAGE_ICON = "app";

const pageMetaSchema = z.strictObject({
    title: z.string().optional(),
    icon: z.string().optional(),
    group: z.string().optional(),
    weight: z.number().optional(),
});

/** The `collabase` field of `package.json`: who the app is and what it asks for; everything else comes from the code. */
const configSchema = z.strictObject({
    id: z.string(),
    slug: z.string().optional(),
    platform: z.string().optional(),
    vendor: z.unknown(),
    name: z.string().optional(),
    summary: z.string().optional(),
    description: z.string().optional(),
    permissions: z.unknown().optional(),
    pages: z.record(z.string(), pageMetaSchema).optional(),
});

export type PageMeta = z.infer<typeof pageMetaSchema>;
export type ProjectBase = { manifest: Record<string, unknown>; handKept: boolean; pageMeta: Record<string, PageMeta> };
export type BaseResult = { ok: true; base: ProjectBase } | { ok: false; errors: Finding[] };

async function readJson(
    path: string,
): Promise<{ found: false } | { found: true; value: unknown } | { found: true; error: string }> {
    const text = await readFile(path, "utf8").catch(() => null);
    if (text === null) return { found: false };
    try {
        return { found: true, value: JSON.parse(text) };
    } catch {
        return { found: true, error: "The file is not valid JSON." };
    }
}

export async function readJsonFile(dir: string, name: string): Promise<Finding | { value: unknown } | null> {
    const result = await readJson(join(dir, name));
    if (!result.found) return null;
    return "error" in result ? { file: name, message: result.error } : { value: result.value };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function slugFromName(name: unknown): string | undefined {
    return typeof name === "string" ? name.replace(/^@[^/]+\//, "") : undefined;
}

function fromPackage(pkg: Record<string, unknown>): BaseResult {
    const config = configSchema.safeParse(pkg.collabase);
    if (!config.success) {
        const issue = config.error.issues[0];
        const where = issue?.path.join(".") ?? "";
        return {
            ok: false,
            errors: [
                {
                    file: "package.json",
                    message: `The "collabase" field is invalid at ${where || "the top"}: ${issue?.message ?? ""}`,
                },
            ],
        };
    }
    const { id, slug, platform, vendor, name, summary, description, permissions, pages } = config.data;
    const manifest = {
        platformVersion: "1",
        id,
        slug: slug ?? slugFromName(pkg.name),
        version: pkg.version,
        platform: platform ?? DEFAULT_PLATFORM_RANGE,
        vendor,
        name: name ?? "app.name",
        summary: summary ?? "app.summary",
        ...(description ? { description } : {}),
        ...(permissions === undefined ? {} : { permissions }),
    };
    return { ok: true, base: { manifest, handKept: false, pageMeta: pages ?? {} } };
}

/**
 * Identity and permissions come from the `collabase` field of `package.json`. A hand-kept `manifest.json`
 * of an older scaffold still works as the base, so existing apps keep building.
 */
export async function readBase(dir: string): Promise<BaseResult> {
    const [pkg, legacy] = await Promise.all([readJsonFile(dir, "package.json"), readJsonFile(dir, "manifest.json")]);
    if (pkg && "value" in pkg && isRecord(pkg.value) && "collabase" in pkg.value) return fromPackage(pkg.value);
    if (legacy && "message" in legacy) return { ok: false, errors: [legacy] };
    if (legacy && isRecord(legacy.value))
        return { ok: true, base: { manifest: legacy.value, handKept: true, pageMeta: {} } };
    return {
        ok: false,
        errors: [{ file: "package.json", message: 'Add a "collabase" field with the id and vendor of the app.' }],
    };
}

/** The platform range an app folder asks for when it keeps no manifest.json, or null when it is no app folder. */
export function platformRangeOfPackage(packageText: string | null): string | null {
    if (packageText === null) return null;
    try {
        const pkg: unknown = JSON.parse(packageText);
        if (!isRecord(pkg) || !isRecord(pkg.collabase)) return null;
        const range = pkg.collabase.platform;
        return typeof range === "string" ? range : DEFAULT_PLATFORM_RANGE;
    } catch {
        return null;
    }
}
