import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

import type { Finding } from "./finding";

const OPTIONAL_LOCALES = ["de", "fr", "it"] as const;

function hasKey(texts: unknown, key: string): boolean {
    let node: unknown = texts;
    for (const part of key.split(".")) {
        if (typeof node !== "object" || node === null || !(part in node)) return false;
        node = Object.getOwnPropertyDescriptor(node, part)?.value;
    }
    return typeof node === "string";
}

function parseJson(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch {
        return undefined;
    }
}

/** English is required; a missing German, French or Italian file and an unresolved key are warnings. */
export async function checkLocales(
    dir: string,
    keys: readonly string[],
): Promise<{ errors: Finding[]; warnings: Finding[] }> {
    const names = await readdir(join(dir, "i18n")).catch((): string[] => []);
    const warnings: Finding[] = OPTIONAL_LOCALES.filter((locale) => !names.includes(`${locale}.json`)).map(
        (locale) => ({
            file: `i18n/${locale}.json`,
            message: "The file is missing, so this language falls back to English.",
        }),
    );
    if (!names.includes("en.json")) {
        return { errors: [{ file: "i18n/en.json", message: "The English texts are required." }], warnings };
    }
    const english = await readFile(join(dir, "i18n", "en.json"), "utf8").then(parseJson, () => undefined);
    if (english === undefined)
        return { errors: [{ file: "i18n/en.json", message: "The file is not valid JSON." }], warnings };
    const missing = keys.filter((key) => !hasKey(english, key));
    return {
        errors: [],
        warnings: [
            ...warnings,
            ...missing.map((key) => ({
                file: "i18n/en.json",
                message: `The text "${key}" is used by the manifest but missing.`,
            })),
        ],
    };
}
