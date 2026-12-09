import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

import { SLUG_MAX_LENGTH, SLUG_MIN_LENGTH, slugSchema } from "@getcollabase/app-contract";

import { EXIT_CODES } from "./exit-codes";

export const TEMPLATE_DIR = new URL("../template/", import.meta.url);

export class ScaffoldError extends Error {
    readonly exitCode: number;

    constructor(exitCode: number, message: string) {
        super(message);
        this.name = "ScaffoldError";
        this.exitCode = exitCode;
    }
}

/** Null when the name is usable as a folder, an npm package and the slug of an app. */
export function validateProjectName(name: string): string | null {
    if (slugSchema.safeParse(name).success) return null;
    return `"${name}" is not a valid project name. Use ${SLUG_MIN_LENGTH} to ${SLUG_MAX_LENGTH} lowercase letters, digits and single hyphens, starting with a letter, for example my-app.`;
}

async function listFiles(root: URL, relative = ""): Promise<string[]> {
    const entries = await readdir(new URL(relative, root), { withFileTypes: true });
    const nested = await Promise.all(
        entries.map((entry) => {
            const path = `${relative}${entry.name}`;
            return entry.isDirectory() ? listFiles(root, `${path}/`) : Promise.resolve([path]);
        }),
    );
    return nested.flat().sort();
}

async function isEmptyOrMissing(dir: string): Promise<boolean> {
    const entries = await readdir(dir).catch(() => []);
    return entries.length === 0;
}

/**
 * Writes the template into `targetDir`, with the project name in the places the template marks.
 * It checks the name and the folder first, so a refused call writes nothing.
 */
export async function scaffoldProject(options: { name: string; targetDir: string }): Promise<{ files: string[] }> {
    const { name, targetDir } = options;
    const invalid = validateProjectName(name);
    if (invalid) throw new ScaffoldError(EXIT_CODES.INVALID_NAME, invalid);
    if (!(await isEmptyOrMissing(targetDir))) {
        throw new ScaffoldError(
            EXIT_CODES.FOLDER_EXISTS,
            `The folder ${targetDir} already exists and is not empty. Pick another name or remove the folder.`,
        );
    }
    const files = await listFiles(TEMPLATE_DIR);
    await Promise.all(
        files.map(async (file) => {
            const text = await readFile(new URL(file, TEMPLATE_DIR), "utf8");
            const target = join(targetDir, file === "gitignore" ? ".gitignore" : file);
            await mkdir(dirname(target), { recursive: true });
            await writeFile(target, text.replaceAll("{{name}}", name));
        }),
    );
    return { files };
}
