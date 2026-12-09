import { duplicates } from "./issues";
import type { ManifestIssue } from "./issues";
import { MAX_BAR_ITEMS_PER_LOCATION, MAX_MENU_ITEMS_PER_LOCATION, isBarLocation } from "./locations";
import type { AppManifestV1 } from "./manifest";

function targetIssues(manifest: AppManifestV1): ManifestIssue[] {
    const panelKeys = new Set(manifest.panels.map((panel) => panel.key));
    const pageKeys = new Set(manifest.pages.map((page) => page.key));
    const issues: ManifestIssue[] = [];
    manifest.menuItems.forEach((item, index) => {
        const { kind, key } = item.target;
        const found =
            (kind === "panel" && panelKeys.has(key)) ||
            (kind === "page" && pageKeys.has(key)) ||
            (kind === "function" && manifest.functions.includes(key));
        if (found) return;
        issues.push({ path: `menuItems.${index}.target.key`, message: `No ${kind} named ${key} is declared` });
    });
    return issues;
}

function perLocationIssues(manifest: AppManifestV1): ManifestIssue[] {
    const counts = new Map<string, number>();
    const issues: ManifestIssue[] = [];
    manifest.menuItems.forEach((item, index) => {
        const count = (counts.get(item.location) ?? 0) + 1;
        counts.set(item.location, count);
        const limit = isBarLocation(item.location) ? MAX_BAR_ITEMS_PER_LOCATION : MAX_MENU_ITEMS_PER_LOCATION;
        if (count > limit) {
            issues.push({ path: `menuItems.${index}.location`, message: `At most ${limit} items at ${item.location}` });
        }
    });
    return issues;
}

/** The checks of the location fields that span several fields; shapes are the job of `locationManifestFields`. */
export function locationManifestIssues(manifest: AppManifestV1): ManifestIssue[] {
    const issues: ManifestIssue[] = [];
    for (const index of duplicates(manifest.panels.map((panel) => panel.key))) {
        issues.push({ path: `panels.${index}.key`, message: "Duplicate panel key" });
    }
    for (const index of duplicates(manifest.menuItems.map((item) => `${item.location}/${item.key}`))) {
        issues.push({ path: `menuItems.${index}.key`, message: "Duplicate menu item key at this location" });
    }
    return [...issues, ...targetIssues(manifest), ...perLocationIssues(manifest)];
}
