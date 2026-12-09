import { readdir } from "node:fs/promises";
import { join } from "node:path";

import type { Finding } from "./finding";
import { readJsonFile } from "./project-config";

type Area = { dir: string; flat?: string; located?: string; keyless?: boolean };

/**
 * One folder per manifest area, one JSON file per entry. A flat file is named after the key of the entry; where a
 * folder also takes places, `<location>/<key>.json` fills the located field and the folder names the place.
 */
const AREAS: readonly Area[] = [
    { dir: "panels", flat: "taskPanels", located: "panels" },
    { dir: "menu-items", located: "menuItems" },
    { dir: "gadgets", flat: "gadgets" },
    { dir: "events", flat: "events", keyless: true },
    { dir: "triggers", flat: "triggers" },
    { dir: "actions", flat: "actions" },
    { dir: "webhooks", flat: "webhooks" },
    { dir: "jobs", flat: "jobs" },
    { dir: "query-functions", flat: "queryFunctions" },
    { dir: "report-types", flat: "reportTypes" },
    { dir: "export-formats", flat: "exportFormats" },
];

const JSON_FILE = /\.json$/;

export type AreaRead = {
    /** The entries per manifest field, in file name order. */
    data: Record<string, unknown[]>;
    /** The file of every entry, at the same index as in `data`, so an issue path leads back to its file. */
    files: Record<string, string[]>;
    errors: Finding[];
};

type Parsed = { field: string; item: Record<string, unknown>; file: string } | Finding;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function placement(area: Area, segments: string[], file: string): { field: string; location?: string } | Finding {
    const [first = "", second = ""] = segments;
    if (segments.length === 1 && area.flat) return { field: area.flat };
    if (segments.length === 2 && area.located) return { field: area.located, location: first };
    const message = area.located
        ? `The file must sit in a folder named after its place, as in src/${area.dir}/<location>/${second || first}.`
        : `The file must sit directly in src/${area.dir}/.`;
    return { file, message };
}

async function parseEntry(dir: string, area: Area, relative: string): Promise<Parsed> {
    const file = `src/${area.dir}/${relative}`;
    const segments = relative.split("/");
    const where = placement(area, segments, file);
    if ("message" in where) return where;
    const read = await readJsonFile(dir, file);
    if (read === null) return { file, message: "The file could not be read." };
    if ("message" in read) return read;
    if (!isRecord(read.value)) return { file, message: "The file must hold one JSON object." };
    const name = (segments.at(-1) ?? "").replace(JSON_FILE, "");
    const declared = read.value.key;
    if (!area.keyless && declared !== undefined && declared !== name)
        return { file, message: `The key "${String(declared)}" must match the file name "${name}".` };
    const located = where.location;
    if (located !== undefined && read.value.location !== undefined && read.value.location !== located)
        return { file, message: `The location "${String(read.value.location)}" must match its folder "${located}".` };
    return {
        field: where.field,
        file,
        item: {
            ...read.value,
            ...(area.keyless ? {} : { key: name }),
            ...(located === undefined ? {} : { location: located }),
        },
    };
}

function isFinding(parsed: Parsed): parsed is Finding {
    return "message" in parsed;
}

async function readArea(dir: string, area: Area): Promise<Parsed[]> {
    const names = await readdir(join(dir, "src", area.dir), { recursive: true }).catch((): string[] => []);
    const relatives = names
        .map((name) => name.split("\\").join("/"))
        .filter((name) => JSON_FILE.test(name))
        .sort();
    return Promise.all(relatives.map((relative) => parseEntry(dir, area, relative)));
}

/** Reads the declarations of the new manifest areas from the app folder; nothing is executed. */
export async function readAreas(dir: string): Promise<AreaRead> {
    const parsed = (await Promise.all(AREAS.map((area) => readArea(dir, area)))).flat();
    const result: AreaRead = { data: {}, files: {}, errors: parsed.filter(isFinding) };
    for (const entry of parsed) {
        if (isFinding(entry)) continue;
        result.data[entry.field] = [...(result.data[entry.field] ?? []), entry.item];
        result.files[entry.field] = [...(result.files[entry.field] ?? []), entry.file];
    }
    return result;
}
