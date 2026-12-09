import type { AppManifestV1 } from "@getcollabase/app-contract";

type Titled = { title?: string; titleKey?: string; description?: string; descriptionKey?: string };

function textsOf(entries: readonly Titled[]): string[] {
    return entries
        .flatMap((entry) => [entry.title, entry.titleKey, entry.description, entry.descriptionKey])
        .filter((key): key is string => key !== undefined);
}

/** Every text key the manifest points at, so the check of the language files covers each declared area. */
export function manifestTextKeys(manifest: AppManifestV1): string[] {
    return [
        manifest.name,
        manifest.summary,
        ...textsOf(manifest.pages),
        ...textsOf(manifest.taskPanels),
        ...textsOf(manifest.panels),
        ...textsOf(manifest.menuItems),
        ...textsOf(manifest.gadgets),
        ...textsOf(manifest.triggers),
        ...textsOf(manifest.actions),
        ...textsOf(manifest.queryFunctions),
        ...textsOf(manifest.reportTypes),
        ...textsOf(manifest.exportFormats),
    ];
}
