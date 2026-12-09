import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";

import { z } from "zod";

import type { Finding } from "./finding";

export type LicenceEntry = { name: string; version: string; license: string };

/** The allowlist of `code-quality.md` for shipped dependencies; the host refuses anything else. */
export const ALLOWED_LICENCES = [
    "MIT",
    "Apache-2.0",
    "BSD-2-Clause",
    "BSD-3-Clause",
    "ISC",
    "0BSD",
    "BlueOak-1.0.0",
    "CC0-1.0",
    "Unlicense",
    "Python-2.0",
    "MIT-0",
    "Zlib",
] as const;

const packageJsonSchema = z.object({
    name: z.string(),
    version: z.string(),
    license: z.union([z.string(), z.object({ type: z.string() })]).optional(),
});

const MODULES = `${sep}node_modules${sep}`;

/** The folder of the package a bundled file belongs to, or null for the app's own files. */
export function packageRoot(path: string): string | null {
    const at = path.lastIndexOf(MODULES);
    if (at < 0) return null;
    const rest = path.slice(at + MODULES.length).split(sep);
    const depth = rest[0]?.startsWith("@") ? 2 : 1;
    return path.slice(0, at + MODULES.length) + rest.slice(0, depth).join(sep);
}

async function readEntry(root: string): Promise<LicenceEntry | null> {
    const text = await readFile(`${root}${sep}package.json`, "utf8").catch(() => null);
    const parsed = packageJsonSchema.safeParse(text === null ? null : JSON.parse(text));
    if (!parsed.success) return null;
    const { license } = parsed.data;
    const resolved = typeof license === "string" ? license : (license?.type ?? "UNKNOWN");
    return { name: parsed.data.name, version: parsed.data.version, license: resolved };
}

/** Lists the third-party packages a bundle contains, from the input files esbuild reports. */
export async function collectLicences(dir: string, inputs: readonly string[]): Promise<LicenceEntry[]> {
    const roots = new Set(inputs.map((input) => packageRoot(resolve(dir, input))).filter((root) => root !== null));
    const entries = await Promise.all([...roots].map(readEntry));
    return entries
        .filter((entry): entry is LicenceEntry => entry !== null)
        .sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
}

export function licenceWarnings(entries: readonly LicenceEntry[]): Finding[] {
    return entries
        .filter((entry) => !(ALLOWED_LICENCES as readonly string[]).includes(entry.license))
        .map((entry) => ({
            file: "licenses.json",
            message: `${entry.name}@${entry.version} has the licence ${entry.license}, which the upload may refuse.`,
        }));
}
