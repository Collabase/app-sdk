import { parseManifest, type AppManifestV1 } from "@getcollabase/app-contract";

import { readAreas, type AreaRead } from "./area-files";
import { readEntries, type Entries } from "./entries";
import type { Finding } from "./finding";
import { checkLocales } from "./locales";
import { checkExtensions } from "./extension-checks";
import { checkLocations } from "./location-checks";
import { manifestTextKeys } from "./manifest-texts";
import { DEFAULT_PAGE_ICON, readBase, readJsonFile, type ProjectBase } from "./project-config";
import { checkSources, type Declared } from "./source-rules";
import { readSources } from "./sources";

export type Project =
    { ok: true; manifest: AppManifestV1; warnings: Finding[] } | { ok: false; errors: Finding[]; warnings: Finding[] };

const SETTINGS_SCOPES = ["global", "space", "project"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function handPage(base: ProjectBase, key: string): Record<string, unknown> {
    const pages: unknown = base.manifest.pages;
    const found = Array.isArray(pages) ? pages.find((page) => isRecord(page) && page.key === key) : undefined;
    return isRecord(found) ? found : {};
}

function pageOf(base: ProjectBase, key: string): Record<string, unknown> {
    const meta = Object.fromEntries(
        Object.entries(base.pageMeta[key] ?? {}).filter(([, value]) => value !== undefined),
    );
    const merged: Record<string, unknown> = { ...handPage(base, key), ...meta };
    return { ...merged, key, title: merged.title ?? `pages.${key}`, icon: merged.icon ?? DEFAULT_PAGE_ICON };
}

async function readDataFiles(dir: string): Promise<{ data: Record<string, unknown>; errors: Finding[] }> {
    const settings = await Promise.all(
        SETTINGS_SCOPES.map(async (scope) => ({
            scope,
            file: `src/settings/${scope}.json`,
            read: await readJsonFile(dir, `src/settings/${scope}.json`),
        })),
    );
    const collections = await readJsonFile(dir, "src/collections.json");
    const errors: Finding[] = [];
    const found: Record<string, unknown> = {};
    for (const { scope, file, read } of settings) {
        if (read === null) continue;
        if ("message" in read) errors.push({ ...read, file });
        else found[scope] = read.value;
    }
    const data: Record<string, unknown> = Object.keys(found).length > 0 ? { settings: found } : {};
    if (collections && "message" in collections) errors.push({ ...collections, file: "src/collections.json" });
    else if (collections) data.collections = collections.value;
    return { data, errors };
}

function assemble(
    base: ProjectBase,
    entries: Entries,
    data: Record<string, unknown>,
    areas: AreaRead,
): Record<string, unknown> {
    return {
        ...base.manifest,
        ...(entries.pages.length > 0 ? { pages: entries.pages.map((page) => pageOf(base, page.key)) } : {}),
        ...(entries.functions.length > 0 ? { functions: entries.functions.map((entry) => entry.name) } : {}),
        ...areas.data,
        ...data,
    };
}

function declaredOf(manifest: AppManifestV1): Declared {
    const { reads, writes, capabilities, hosts } = manifest.permissions;
    return {
        areas: [...new Set([...reads, ...writes])],
        capabilities,
        hosts,
        platform: {
            jobs: manifest.jobs.length > 0,
            automation: manifest.triggers.length > 0,
            collections: manifest.collections.length > 0,
            leases: manifest.collections.length > 0,
            files: manifest.fileCollections.length > 0,
            clients: manifest.clients.length > 0,
        },
    };
}

/** Maps a manifest issue such as `pages.1.icon` back to the file that declared the entry. */
function locate(path: string, entries: Entries, areas: AreaRead): Finding {
    const [group = "", index] = path.split(".");
    const entry =
        group === "pages"
            ? entries.pages[Number(index)]?.file
            : group === "functions"
              ? entries.functions[Number(index)]?.file
              : areas.files[group]?.[Number(index)];
    return { file: entry ?? "manifest", message: path };
}

/**
 * Builds the manifest from the folder structure and the `define*` calls and checks it with the rules of the upload:
 * the same `parseManifest` of the contract, then the rules for components, rights, styles and texts.
 */
export async function loadProject(dir: string): Promise<Project> {
    const baseResult = await readBase(dir);
    if (!baseResult.ok) return { ok: false, errors: baseResult.errors, warnings: [] };
    const [files, dataFiles, areas] = await Promise.all([readSources(dir), readDataFiles(dir), readAreas(dir)]);
    const entries = readEntries(files);
    const raw = assemble(baseResult.base, entries, dataFiles.data, areas);
    const parsed = parseManifest(raw);
    const warnings: Finding[] = baseResult.base.handKept
        ? [
              {
                  file: "manifest.json",
                  message:
                      'A hand-kept manifest.json is still read. Move the id, vendor and permissions to the "collabase" field of package.json.',
              },
          ]
        : [];
    const early = [...entries.errors, ...dataFiles.errors, ...areas.errors];
    if (!parsed.ok) {
        const issues = parsed.issues.map((issue) => ({
            ...locate(issue.path, entries, areas),
            message: `${issue.path}: ${issue.message}`,
        }));
        return { ok: false, errors: [...early, ...issues], warnings };
    }
    const { manifest } = parsed;
    const locales = await checkLocales(dir, manifestTextKeys(manifest));
    const locations = checkLocations(manifest, files, areas);
    const extensions = checkExtensions(manifest, files, areas);
    const errors = [
        ...early,
        ...checkSources(files, declaredOf(manifest)),
        ...locations.errors,
        ...extensions.errors,
        ...locales.errors,
    ];
    const all = [...warnings, ...locations.warnings, ...extensions.warnings, ...locales.warnings];
    return errors.length > 0 ? { ok: false, errors, warnings: all } : { ok: true, manifest, warnings: all };
}
