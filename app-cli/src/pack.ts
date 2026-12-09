import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { strToU8, zipSync } from "fflate";

import { SERVER_OUTPUT, UI_OUTPUT } from "./build";
import { formatFinding } from "./finding";
import type { LicenceEntry } from "./licences";
import { loadProject } from "./project";
import { buildSignatureFile, SIGNATURE_FILE, type SigningKey } from "./signing";

const CHECKSUMS_FILE = "checksums.json";

async function readOptional(path: string): Promise<Uint8Array | null> {
    return readFile(path).then(
        (bytes) => new Uint8Array(bytes),
        () => null,
    );
}

async function localeFiles(dir: string): Promise<[string, Uint8Array][]> {
    const names = await readdir(join(dir, "i18n")).catch(() => []);
    const entries = await Promise.all(
        names
            .filter((name) => name.endsWith(".json"))
            .map(async (name): Promise<[string, Uint8Array]> => [
                `i18n/${name}`,
                new Uint8Array(await readFile(join(dir, "i18n", name))),
            ]),
    );
    return entries;
}

function sha256Hex(bytes: Uint8Array): string {
    return createHash("sha256").update(bytes).digest("hex");
}

/**
 * Zips the manifest, the built bundles and the texts of an app with a `checksums.json` that lists
 * every other file. A server bundle brings a `licenses.json` with the third-party packages it contains.
 * With a signing key it adds a `signature.json` over the exact bytes of `checksums.json`.
 */
export async function zipPackage(
    dir: string,
    manifest: Uint8Array,
    licences: readonly LicenceEntry[] = [],
    signingKey?: SigningKey,
): Promise<Uint8Array> {
    const [ui, server, locales] = await Promise.all([
        readOptional(join(dir, UI_OUTPUT)),
        readOptional(join(dir, SERVER_OUTPUT)),
        localeFiles(dir),
    ]);
    const files: Record<string, Uint8Array> = { "manifest.json": manifest, ...Object.fromEntries(locales) };
    if (ui) files["ui/index.js"] = ui;
    if (server) {
        files["server/index.js"] = server;
        files["licenses.json"] = strToU8(JSON.stringify(licences));
    }
    const checksums = Object.fromEntries(Object.entries(files).map(([name, bytes]) => [name, sha256Hex(bytes)]));
    const checksumsFile = strToU8(JSON.stringify(checksums, null, 2));
    const all: Record<string, Uint8Array> = { ...files, [CHECKSUMS_FILE]: checksumsFile };
    if (signingKey) all[SIGNATURE_FILE] = buildSignatureFile(checksumsFile, signingKey);
    return zipSync(all);
}

/** The dev loop: the manifest comes from the folder, or from a hand-kept `manifest.json` of an older scaffold. */
export async function packDevPackage(dir: string): Promise<Uint8Array> {
    const handKept = await readOptional(join(dir, "manifest.json"));
    if (handKept) return zipPackage(dir, handKept);
    const project = await loadProject(dir);
    if (!project.ok) throw new Error(project.errors.map(formatFinding).join("; "));
    return zipPackage(dir, strToU8(JSON.stringify(project.manifest, null, 2)));
}
