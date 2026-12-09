import { access, readdir } from "node:fs/promises";
import { join } from "node:path";

import { context, type BuildOptions, type Plugin } from "esbuild";

export type BuildResult = { ok: true; target?: "ui" | "server"; inputs?: string[] } | { ok: false; errors: string[] };

export const UI_ENTRY = "src/index.ts";
export const SERVER_ENTRY = "src/server.ts";
export const UI_OUTPUT = "dist/ui/index.js";
export const SERVER_OUTPUT = "dist/server/index.js";

async function exists(path: string): Promise<boolean> {
    return access(path).then(
        () => true,
        () => false,
    );
}

const FUNCTIONS_DIR = "src/functions";
const FUNCTION_FILE_SUFFIX = ".server.ts";

/** The `src/functions/*.server.ts` files, in a fixed order so the bundle never depends on the disk. */
async function functionFiles(dir: string): Promise<string[]> {
    const names = await readdir(join(dir, FUNCTIONS_DIR)).catch((): string[] => []);
    return names
        .filter((name) => name.endsWith(FUNCTION_FILE_SUFFIX))
        .sort()
        .map((name) => `./${FUNCTIONS_DIR}/${name.slice(0, -3)}`);
}

/**
 * The input of the server bundle: `src/server.ts` alone, or a generated entry that re-exports it and every
 * function file, so one bundle holds every function the manifest names.
 */
function serverInput(
    files: readonly string[],
    hasMain: boolean,
    dir: string,
): Pick<BuildOptions, "entryPoints" | "stdin"> {
    if (files.length === 0) return { entryPoints: [SERVER_ENTRY] };
    const modules = [...(hasMain ? ["./src/server"] : []), ...files];
    return {
        stdin: {
            contents: modules.map((module) => `export * from "${module}";`).join("\n"),
            resolveDir: dir,
            sourcefile: "server-entry.ts",
            loader: "ts",
        },
    };
}

function reporter(target: "ui" | "server", onBuilt: (result: BuildResult) => void): Plugin {
    return {
        name: "report",
        setup(build) {
            build.onEnd((result) => {
                const errors = result.errors.map((error) => error.text);
                onBuilt(
                    errors.length === 0
                        ? { ok: true, target, inputs: Object.keys(result.metafile?.inputs ?? {}) }
                        : { ok: false, errors },
                );
            });
        },
    };
}

/** Bundles the page code and the server functions; with `watch` it rebuilds on every change. */
export async function buildApp(options: {
    dir: string;
    watch: boolean;
    onBuilt: (result: BuildResult) => void;
}): Promise<{ stop: () => Promise<void> }> {
    const { dir, watch, onBuilt } = options;
    const common: BuildOptions = {
        bundle: true,
        format: "esm",
        logLevel: "silent",
        absWorkingDir: dir,
        metafile: true,
    };
    const [hasUi, hasMain, functions] = await Promise.all([
        exists(join(dir, UI_ENTRY)),
        exists(join(dir, SERVER_ENTRY)),
        functionFiles(dir),
    ]);
    const hasServer = hasMain || functions.length > 0;
    const contexts = await Promise.all([
        ...(hasUi
            ? [
                  context({
                      ...common,
                      plugins: [reporter("ui", onBuilt)],
                      entryPoints: [UI_ENTRY],
                      outfile: UI_OUTPUT,
                      platform: "browser",
                      // The window starts this file as a classic worker script, which cannot hold import or export.
                      format: "iife",
                      jsx: "automatic",
                  }),
              ]
            : []),
        ...(hasServer
            ? [
                  context({
                      ...common,
                      plugins: [reporter("server", onBuilt)],
                      ...serverInput(functions, hasMain, dir),
                      outfile: SERVER_OUTPUT,
                      platform: "neutral",
                  }),
              ]
            : []),
    ]);
    if (watch) await Promise.all(contexts.map((entry) => entry.watch()));
    else await Promise.all(contexts.map((entry) => entry.rebuild().catch(() => undefined)));
    const stop = async (): Promise<void> => {
        await Promise.all(contexts.map((entry) => entry.dispose()));
    };
    if (!watch) await stop();
    return { stop };
}
