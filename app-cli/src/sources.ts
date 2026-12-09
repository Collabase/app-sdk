import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

export type SourceFile = { path: string; text: string };

const SOURCE_FILE = /\.(ts|tsx)$/;
const TEST_FILE = /\.(test|spec)\.(ts|tsx)$/;

/** Reads every source file under `src`, with paths relative to the app folder and always with `/`. */
export async function readSources(dir: string): Promise<SourceFile[]> {
    const names = await readdir(join(dir, "src"), { recursive: true }).catch((): string[] => []);
    const paths = names.filter((name) => SOURCE_FILE.test(name) && !TEST_FILE.test(name));
    return Promise.all(
        paths.map(async (name) => ({
            path: `src/${name.split("\\").join("/")}`,
            text: await readFile(join(dir, "src", name), "utf8"),
        })),
    );
}

export function lineOf(text: string, index: number): number {
    return text.slice(0, index).split("\n").length;
}
