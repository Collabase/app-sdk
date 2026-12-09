import type { AppManifestV1 } from "@getcollabase/app-contract";

import type { AreaRead } from "./area-files";
import type { Finding } from "./finding";
import { lineOf, type SourceFile } from "./sources";

export type LocationFindings = { errors: Finding[]; warnings: Finding[] };

const PANEL_VIEW_FILE = /^src\/panels\/([^/]+)\/([^/]+)\.tsx$/;
const DEFINE_PANEL = /\bdefine(?:Panel|Page)\(\s*\{([^}]*)/g;
const KEY_ARGUMENT = /\bkey:\s*["']([^"']*)["']/;
const LOCATION_ARGUMENT = /\blocation:\s*["']([^"']*)["']/;
const INDEX_FILE = "src/index.ts";

function panelFindings(manifest: AppManifestV1, files: readonly SourceFile[], areas: AreaRead): LocationFindings {
    const errors: Finding[] = [];
    const warnings: Finding[] = [];
    const known = new Set(manifest.panels.map((panel) => `src/panels/${panel.location}/${panel.key}.tsx`));
    const taken = new Set([...manifest.pages, ...manifest.taskPanels].map((entry) => entry.key));
    const index = files.find((file) => file.path === INDEX_FILE);

    manifest.panels.forEach((panel, position) => {
        const declaration = areas.files.panels?.[position] ?? "manifest";
        const view = `src/panels/${panel.location}/${panel.key}.tsx`;
        const file = files.find((candidate) => candidate.path === view);
        if (taken.has(panel.key))
            errors.push({
                file: declaration,
                message: `The panel key "${panel.key}" is already used by a page or a task panel; the view of a panel is found by its key.`,
            });
        if (!file) {
            errors.push({
                file: declaration,
                message: `The panel "${panel.key}" has no view: add ${view} with a definePanel call.`,
            });
            return;
        }
        const call = [...file.text.matchAll(DEFINE_PANEL)][0];
        const body = call?.[1] ?? "";
        const line = call ? lineOf(file.text, call.index) : 1;
        const key = KEY_ARGUMENT.exec(body)?.[1];
        const location = LOCATION_ARGUMENT.exec(body)?.[1];
        if (!call) errors.push({ file: view, message: "The view has no definePanel call with a key." });
        else if (key !== panel.key)
            errors.push({
                file: view,
                line,
                message: `The panel key "${key ?? ""}" must match its file name "${panel.key}".`,
            });
        else if (location !== undefined && location !== panel.location)
            errors.push({
                file: view,
                line,
                message: `The location "${location}" must match its folder "${panel.location}".`,
            });
        if (index && !index.text.includes(`/panels/${panel.location}/${panel.key}`))
            warnings.push({
                file: INDEX_FILE,
                message: `The view ${view} is not imported here, so the panel stays empty.`,
            });
    });

    for (const file of files) {
        if (PANEL_VIEW_FILE.test(file.path) && !known.has(file.path))
            errors.push({
                file: file.path,
                message: `The view has no declaration: add ${file.path.replace(/\.tsx$/, ".json")} with the title and icon of the panel.`,
            });
    }
    return { errors, warnings };
}

/** Checks that every panel has its view in code. Targets of menu entries are checked by the contract. */
export function checkLocations(
    manifest: AppManifestV1,
    files: readonly SourceFile[],
    areas: AreaRead,
): LocationFindings {
    return panelFindings(manifest, files, areas);
}
