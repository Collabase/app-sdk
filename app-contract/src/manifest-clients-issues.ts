import { duplicates } from "./issues";
import type { ManifestIssue } from "./issues";
import { MAX_QUALIFIED_TOOL_NAME_LENGTH } from "./manifest-clients";
import type { AppManifestV1 } from "./manifest";

const SLUG_SEPARATOR = "__";

function duplicateIssues(values: readonly string[], base: string, key: string, message: string): ManifestIssue[] {
    return duplicates(values).map((index) => ({ path: `${base}.${index}.${key}`, message }));
}

function undeclaredFunction(declared: ReadonlySet<string>, name: string | undefined, path: string): ManifestIssue[] {
    if (name === undefined || declared.has(name)) return [];
    return [{ path, message: `Function ${name} is not declared in functions` }];
}

function toolIssues(manifest: AppManifestV1, declared: ReadonlySet<string>): ManifestIssue[] {
    const issues: ManifestIssue[] = [];
    manifest.mcpTools.forEach((tool, index) => {
        const base = `mcpTools.${index}`;
        issues.push(...undeclaredFunction(declared, tool.function, `${base}.function`));
        issues.push(...undeclaredFunction(declared, tool.applyFunction, `${base}.applyFunction`));
        issues.push(...undeclaredFunction(declared, tool.undoFunction, `${base}.undoFunction`));
        if (tool.write && tool.applyFunction === undefined) {
            issues.push({ path: `${base}.applyFunction`, message: "A writing tool needs an applyFunction" });
        }
        if (!tool.write && tool.applyFunction !== undefined) {
            issues.push({ path: `${base}.applyFunction`, message: "A read-only tool cannot have an applyFunction" });
        }
        if (!tool.write && tool.undoFunction !== undefined) {
            issues.push({ path: `${base}.undoFunction`, message: "A read-only tool cannot have an undoFunction" });
        }
        if (`${manifest.slug}${SLUG_SEPARATOR}${tool.name}`.length > MAX_QUALIFIED_TOOL_NAME_LENGTH) {
            issues.push({
                path: `${base}.name`,
                message: `${manifest.slug}${SLUG_SEPARATOR}<name> must be at most ${MAX_QUALIFIED_TOOL_NAME_LENGTH} characters`,
            });
        }
    });
    return issues;
}

/** The checks of the client fields that span several fields; field shapes are the job of `clientManifestFields`. */
export function clientManifestIssues(manifest: AppManifestV1): ManifestIssue[] {
    const declared = new Set(manifest.functions);
    const issues: ManifestIssue[] = [
        ...duplicateIssues(
            manifest.clients.map((client) => client.clientId),
            "clients",
            "clientId",
            "Duplicate clientId",
        ),
        ...duplicateIssues(
            manifest.clientEndpoints.map((endpoint) => endpoint.name),
            "clientEndpoints",
            "name",
            "Duplicate endpoint name",
        ),
        ...duplicateIssues(
            manifest.fileCollections.map((collection) => collection.name),
            "fileCollections",
            "name",
            "Duplicate collection name",
        ),
        ...duplicateIssues(
            manifest.mcpTools.map((tool) => tool.name),
            "mcpTools",
            "name",
            "Duplicate tool name",
        ),
        ...duplicateIssues(
            manifest.aiContext.map((provider) => provider.name),
            "aiContext",
            "name",
            "Duplicate context provider name",
        ),
    ];
    const kinds = new Set(manifest.clients.flatMap((client) => client.kinds));
    manifest.clientEndpoints.forEach((endpoint, index) => {
        const base = `clientEndpoints.${index}`;
        issues.push(...undeclaredFunction(declared, endpoint.function, `${base}.function`));
        endpoint.clientKinds.forEach((kind, kindIndex) => {
            if (kinds.has(kind)) return;
            issues.push({
                path: `${base}.clientKinds.${kindIndex}`,
                message: `No declared client has the kind ${kind}`,
            });
        });
    });
    manifest.aiContext.forEach((provider, index) => {
        issues.push(...undeclaredFunction(declared, provider.function, `aiContext.${index}.function`));
    });
    return [...issues, ...toolIssues(manifest, declared)];
}
