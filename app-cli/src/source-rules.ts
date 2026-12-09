import { APP_SCOPE_ALLOWLIST, REMOTE_ELEMENT_NAMES } from "@getcollabase/app-contract";

import type { Finding } from "./finding";
import { lineOf, type SourceFile } from "./sources";

/** What the manifest declares that a `ctx.platform` area needs before the host answers it. */
export type DeclaredPlatformAreas = {
    jobs: boolean;
    automation: boolean;
    collections: boolean;
    leases: boolean;
    files: boolean;
    clients: boolean;
};

export type Declared = {
    areas: readonly string[];
    capabilities: readonly string[];
    hosts: readonly string[];
    /** Left out by callers that do not check the platform areas. */
    platform?: DeclaredPlatformAreas;
};

const SDK_MODULE = "@getcollabase/app-sdk";
const CSS_IMPORT = /(?:\bfrom\s*|\bimport\s*\(?\s*)["'][^"']+\.css(?:\?[^"']*)?["']/g;
const API_AREA = /\bctx\.api\.(?!request\b)([A-Za-z]+)|["'`]\/api\/v1\/([a-z-]+)/g;
const CAPABILITY_USE = /\bctx\.(?:platform\.)?(notify|ai|audit|search)\b/g;
const PLATFORM_USE = /\bctx\.platform\.(jobs|automation|collections|leases|files|clients)\b/g;
const PLATFORM_DECLARATION: Record<keyof DeclaredPlatformAreas, string> = {
    jobs: "jobs",
    automation: "triggers",
    collections: "collections",
    leases: "collections",
    files: "file collections",
    clients: "clients",
};
const FETCH_HOST = /\bctx\.fetch\(\s*["'`]https?:\/\/([^/"'`:?#]+)/g;
// A tag never follows an identifier or a closing parenthesis directly: `useState<Counts>(` is a generic.
const JSX_TAG = /(?<![\w$.)\]])<([A-Z][A-Za-z0-9]*)(?=[\s/>])/g;
const IMPORT_CLAUSE = /\bimport\s+(?:type\s+)?([^"';]+?)\s+from\s*["']([^"']+)["']/g;
const LOCAL_DECLARATION = /\b(?:function|const|class)\s+([A-Z][A-Za-z0-9]*)/g;

const KNOWN_AREAS = new Set(Object.keys(APP_SCOPE_ALLOWLIST));
const KNOWN_ELEMENTS = new Set<string>(REMOTE_ELEMENT_NAMES);

function hostAllowed(host: string, hosts: readonly string[]): boolean {
    return hosts.some((allowed) =>
        allowed.startsWith("*.") ? host.endsWith(allowed.slice(1)) && host !== allowed.slice(2) : host === allowed,
    );
}

/** Names bound by an import clause such as `Stack, { Button as B }`, mapped to the module they come from. */
function importedNames(text: string): Map<string, string> {
    const names = new Map<string, string>();
    for (const match of text.matchAll(IMPORT_CLAUSE)) {
        const [, clause = "", module = ""] = match;
        for (const part of clause.replace(/[{}*]/g, ",").split(",")) {
            const name = part
                .trim()
                .replace(/^type\s+/, "")
                .split(/\s+as\s+/)
                .pop()
                ?.trim();
            if (name) names.set(name, module);
        }
    }
    return names;
}

function componentFindings(file: SourceFile): Finding[] {
    if (!file.path.endsWith(".tsx")) return [];
    const imported = importedNames(file.text);
    const local = new Set([...file.text.matchAll(LOCAL_DECLARATION)].map((match) => match[1]));
    const findings: Finding[] = [];
    for (const tag of file.text.matchAll(JSX_TAG)) {
        const name = tag[1] ?? "";
        const line = lineOf(file.text, tag.index);
        const from = imported.get(name);
        if (from === SDK_MODULE && !KNOWN_ELEMENTS.has(name)) {
            findings.push({
                file: file.path,
                line,
                message: `Unknown component ${name}: the platform has no such element.`,
            });
        } else if (from === undefined && !local.has(name)) {
            findings.push({
                file: file.path,
                line,
                message: `Unknown component ${name}: it is neither imported nor declared.`,
            });
        }
    }
    return findings;
}

function matches(file: SourceFile, pattern: RegExp): { match: RegExpMatchArray; line: number }[] {
    return [...file.text.matchAll(pattern)].map((match) => ({ match, line: lineOf(file.text, match.index) }));
}

function isPlatformArea(value: string | undefined): value is keyof DeclaredPlatformAreas {
    return (
        value === "jobs" ||
        value === "automation" ||
        value === "collections" ||
        value === "leases" ||
        value === "files" ||
        value === "clients"
    );
}

function capabilityAllowed(capability: string, declared: readonly string[]): boolean {
    return declared.includes(capability) || (capability === "notify" && declared.includes("notify:urgent"));
}

/** The rules the upload applies to the code, checked on the source so a failure names the file and the line. */
export function checkSources(files: readonly SourceFile[], declared: Declared): Finding[] {
    return files.flatMap((file) => [
        ...componentFindings(file),
        ...matches(file, CSS_IMPORT).map(({ line }) => ({
            file: file.path,
            line,
            message: "Stylesheets cannot be imported: apps have no styles of their own.",
        })),
        ...matches(file, API_AREA).flatMap(({ match, line }): Finding[] => {
            const area = (match[1] ?? match[2] ?? "").toLowerCase();
            if (declared.areas.includes(area)) return [];
            const reason = KNOWN_AREAS.has(area) ? "is not declared in the permissions" : "is not open to apps";
            return [{ file: file.path, line, message: `The API area "${area}" ${reason}.` }];
        }),
        ...matches(file, CAPABILITY_USE).flatMap(({ match, line }): Finding[] =>
            capabilityAllowed(match[1] ?? "", declared.capabilities)
                ? []
                : [
                      {
                          file: file.path,
                          line,
                          message: `The capability "${match[1]}" is not declared in the permissions.`,
                      },
                  ],
        ),
        ...matches(file, PLATFORM_USE).flatMap(({ match, line }): Finding[] => {
            const area = match[1];
            if (!declared.platform || !isPlatformArea(area) || declared.platform[area]) return [];
            return [
                {
                    file: file.path,
                    line,
                    message: `ctx.platform.${area} is used but the manifest declares no ${PLATFORM_DECLARATION[area]}.`,
                },
            ];
        }),
        ...matches(file, FETCH_HOST).flatMap(({ match, line }): Finding[] =>
            hostAllowed(match[1] ?? "", declared.hosts)
                ? []
                : [{ file: file.path, line, message: `The host "${match[1]}" is not declared in the permissions.` }],
        ),
    ]);
}
