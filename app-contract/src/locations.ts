import { z } from "zod";

import { i18nKeySchema, kebabNameSchema } from "./ids";

export const PANEL_LOCATIONS = ["page.panel", "project.panel", "registryObject.panel", "space.panel"] as const;
export const MENU_LOCATIONS = ["task.menu", "page.menu", "project.menu", "registryObject.menu"] as const;
export const BAR_LOCATIONS = ["task.bar", "page.bar", "registryObject.bar"] as const;

/** The closed list of places an app can attach to. `task.panel` is not here: it is `taskPanels`. */
export const APP_LOCATIONS = [...PANEL_LOCATIONS, ...MENU_LOCATIONS, ...BAR_LOCATIONS] as const;

/** The work item panel: declared as `taskPanels`, shown like a location panel, always for a task. */
export const TASK_PANEL_LOCATION = "task.panel";
/** Every place the host resolves entries for: the locations and the work item panel. */
export const RESOLVABLE_LOCATIONS = [...APP_LOCATIONS, TASK_PANEL_LOCATION] as const;

export const LOCATION_ENTITY_KINDS = ["TASK", "PAGE", "PROJECT", "REGISTRY_OBJECT", "SPACE"] as const;
export const MENU_ITEM_REQUIRES = ["view", "edit"] as const;
export const MENU_ITEM_TARGET_KINDS = ["panel", "page", "function"] as const;

export const MAX_LOCATION_PANELS = 10;
export const MAX_MENU_ITEMS = 20;
export const MAX_MENU_ITEMS_PER_LOCATION = 5;
export const MAX_BAR_ITEMS_PER_LOCATION = 2;

export type PanelLocation = (typeof PANEL_LOCATIONS)[number];
export type MenuLocation = (typeof MENU_LOCATIONS)[number];
export type BarLocation = (typeof BAR_LOCATIONS)[number];
export type AppLocation = (typeof APP_LOCATIONS)[number];
export type ResolvableLocation = (typeof RESOLVABLE_LOCATIONS)[number];
export type LocationEntityKind = (typeof LOCATION_ENTITY_KINDS)[number];

export const LOCATION_ENTITY_KIND: Record<AppLocation, LocationEntityKind> = {
    "page.panel": "PAGE",
    "project.panel": "PROJECT",
    "registryObject.panel": "REGISTRY_OBJECT",
    "space.panel": "SPACE",
    "task.menu": "TASK",
    "page.menu": "PAGE",
    "project.menu": "PROJECT",
    "registryObject.menu": "REGISTRY_OBJECT",
    "task.bar": "TASK",
    "page.bar": "PAGE",
    "registryObject.bar": "REGISTRY_OBJECT",
};

export function isBarLocation(location: AppLocation): location is BarLocation {
    return location.endsWith(".bar");
}

const locationPanelSchema = z.strictObject({
    key: kebabNameSchema,
    location: z.enum(PANEL_LOCATIONS),
    titleKey: i18nKeySchema,
    icon: z.string().min(1).max(64),
    weight: z.number().int().min(0).max(999).default(100),
});

const menuItemSchema = z.strictObject({
    key: kebabNameSchema,
    location: z.enum([...MENU_LOCATIONS, ...BAR_LOCATIONS]),
    titleKey: i18nKeySchema,
    icon: z.string().min(1).max(64),
    weight: z.number().int().min(0).max(999).default(100),
    requires: z.enum(MENU_ITEM_REQUIRES).default("view"),
    target: z.strictObject({
        kind: z.enum(MENU_ITEM_TARGET_KINDS),
        key: z.string().min(1).max(64),
    }),
});

export const locationManifestFields = {
    panels: z.array(locationPanelSchema).max(MAX_LOCATION_PANELS).default([]),
    menuItems: z.array(menuItemSchema).max(MAX_MENU_ITEMS).default([]),
};

/** What a location hands to the app: the kind and id of the object, never its title. */
export const locationContextSchema = z
    .strictObject({
        location: z.enum(APP_LOCATIONS),
        entity: z.strictObject({
            kind: z.enum(LOCATION_ENTITY_KINDS),
            id: z.string().min(1).max(64),
        }),
    })
    .refine((context) => LOCATION_ENTITY_KIND[context.location] === context.entity.kind, {
        message: "The object kind does not belong to the location",
        path: ["entity", "kind"],
    });

export type LocationPanel = z.infer<typeof locationPanelSchema>;
export type MenuItem = z.infer<typeof menuItemSchema>;
export type LocationContext = z.infer<typeof locationContextSchema>;
