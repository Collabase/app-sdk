import type { AppContext, LocationEntityKind, PanelLocation } from "@getcollabase/app-contract";
import { createElement, useSyncExternalStore, type ReactNode } from "react";

import type { PageDefinition } from "./define";

/** The ids of the objects a window was opened for; a field is set only when the window has that object. */
export type ObjectIds = AppContext["objectIds"];

/** The kind of object each panel place shows. */
type PanelKinds = {
    "page.panel": "PAGE";
    "project.panel": "PROJECT";
    "registryObject.panel": "REGISTRY_OBJECT";
    "space.panel": "SPACE";
};

export type PanelProps<L extends PanelLocation> = {
    location: L;
    entity: { kind: PanelKinds[L]; id: string };
};

const PANEL_KIND = {
    "page.panel": "PAGE",
    "project.panel": "PROJECT",
    "registryObject.panel": "REGISTRY_OBJECT",
    "space.panel": "SPACE",
} as const satisfies PanelKinds;

const ID_FIELD = {
    TASK: "taskId",
    PAGE: "pageId",
    PROJECT: "projectId",
    REGISTRY_OBJECT: "registryObjectId",
    SPACE: "spaceId",
} as const satisfies Record<LocationEntityKind, keyof ObjectIds>;

let objectIds: ObjectIds = {};
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

/** Called by the page worker when the host hands over the object the window was opened for. */
export function provideObjectIds(ids: ObjectIds): void {
    objectIds = ids;
    for (const listener of listeners) listener();
}

export function currentObjectIds(): ObjectIds {
    return objectIds;
}

/**
 * The ids of the object the window was opened for, for example `taskId` in the work item panel. A component that
 * reads them draws again when the host hands over other ids, so a late handover never leaves it with stale ones.
 */
export function useObjectIds(): ObjectIds {
    return useSyncExternalStore(subscribe, currentObjectIds, currentObjectIds);
}

/**
 * Defines the view of a panel. The key is the file name and `location` its folder under `src/panels/`; the component
 * gets the kind and id of the object, never its title. A panel without an object renders nothing.
 */
export function definePanel<L extends PanelLocation>(definition: {
    key: string;
    location: L;
    component: (props: PanelProps<L>) => ReactNode;
}): PageDefinition {
    const { key, location, component } = definition;
    const kind = PANEL_KIND[location];
    return {
        key,
        component: () => {
            const id = objectIds[ID_FIELD[kind]];
            return id === undefined ? null : createElement(component, { location, entity: { kind, id } });
        },
    };
}
