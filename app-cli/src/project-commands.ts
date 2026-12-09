import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import type { AppManifestV1 } from "@getcollabase/app-contract";
import { strToU8 } from "fflate";

import { buildApp, type BuildResult } from "./build";
import { formatFinding, type Finding } from "./finding";
import { collectLicences, licenceWarnings, type LicenceEntry } from "./licences";
import { zipPackage } from "./pack";
import { loadProject } from "./project";
import { readSigningKey, type SigningKey } from "./signing";
import { EXIT_CODES } from "./exit-codes";
import { messageFor } from "./messages";

export const MAX_PACKAGE_BYTES = 20 * 1024 * 1024;
const OUTPUT_DIR = "dist";

export type CommandResult = { code: number; message?: string };
export type ProjectDeps = { log: (line: string) => void; build?: typeof buildApp };

type Built = { manifest: AppManifestV1; licences: LicenceEntry[] };

function failed(findings: readonly Finding[]): CommandResult {
    const lines = findings.map((finding) => `  ${formatFinding(finding)}`).join("\n");
    return { code: EXIT_CODES.FAILURE, message: messageFor("FAILURE", `the build found problems\n${lines}`) };
}

async function bundle(dir: string, deps: ProjectDeps): Promise<BuildResult[]> {
    const results: BuildResult[] = [];
    await (deps.build ?? buildApp)({ dir, watch: false, onBuilt: (result) => results.push(result) });
    return results;
}

async function buildProject(dir: string, deps: ProjectDeps): Promise<Built | CommandResult> {
    const project = await loadProject(dir);
    for (const warning of project.warnings) deps.log(`Warning: ${formatFinding(warning)}`);
    if (!project.ok) return failed(project.errors);
    const results = await bundle(dir, deps);
    if (results.length === 0)
        return failed([{ file: "src", message: "The app has neither src/index.ts nor src/server.ts." }]);
    const errors = results.flatMap((result) => (result.ok ? [] : result.errors.map((message) => ({ message }))));
    if (errors.length > 0) return failed(errors);
    const inputs = results.flatMap((result) => (result.ok && result.target === "server" ? (result.inputs ?? []) : []));
    const licences = await collectLicences(dir, inputs);
    for (const warning of licenceWarnings(licences)) deps.log(`Warning: ${formatFinding(warning)}`);
    return { manifest: project.manifest, licences };
}

function isBuilt(value: Built | CommandResult): value is Built {
    return "manifest" in value;
}

/** Checks the folder, bundles UI and server and writes the generated manifest to `dist/manifest.json`. */
export async function runBuild(dir: string, deps: ProjectDeps): Promise<CommandResult> {
    const built = await buildProject(dir, deps);
    if (!isBuilt(built)) return built;
    await mkdir(join(dir, OUTPUT_DIR), { recursive: true });
    await writeFile(join(dir, OUTPUT_DIR, "manifest.json"), JSON.stringify(built.manifest, null, 2));
    deps.log(`Built ${built.manifest.id} ${built.manifest.version}.`);
    return { code: EXIT_CODES.OK };
}

async function loadSigningKey(path: string): Promise<SigningKey | CommandResult> {
    const text = await readFile(path, "utf8").catch(() => null);
    if (text === null)
        return { code: EXIT_CODES.SIGN_KEY, message: messageFor("SIGN_KEY", "the key file cannot be read") };
    const result = readSigningKey(text);
    if (result.ok) return result.key;
    const detail = result.reason === "NOT_ED25519" ? "it is not an Ed25519 key" : "it is not a PKCS8 PEM private key";
    return { code: EXIT_CODES.SIGN_KEY, message: messageFor("SIGN_KEY", detail) };
}

/**
 * Builds and zips the app into `dist/<slug>-<version>.zip`; a package over the upload limit is refused.
 * With `signKeyPath` the package carries a `signature.json`; the key is read before the build starts.
 */
export async function runPackage(dir: string, deps: ProjectDeps, signKeyPath?: string): Promise<CommandResult> {
    const signing = signKeyPath === undefined ? undefined : await loadSigningKey(signKeyPath);
    if (signing && "code" in signing) return signing;
    const built = await buildProject(dir, deps);
    if (!isBuilt(built)) return built;
    const { manifest, licences } = built;
    const zip = await zipPackage(dir, strToU8(JSON.stringify(manifest, null, 2)), licences, signing);
    if (zip.byteLength > MAX_PACKAGE_BYTES) {
        const size = (zip.byteLength / 1024 / 1024).toFixed(1);
        return failed([{ message: `The package is ${size} MB; the limit is ${MAX_PACKAGE_BYTES / 1024 / 1024} MB.` }]);
    }
    const target = join(dir, OUTPUT_DIR, `${manifest.slug}-${manifest.version}.zip`);
    await mkdir(join(dir, OUTPUT_DIR), { recursive: true });
    await writeFile(target, zip);
    deps.log(`Packed ${target} (${zip.byteLength} bytes).`);
    if (signing) deps.log(`Signed with key ${signing.fingerprint}.`);
    return { code: EXIT_CODES.OK };
}
