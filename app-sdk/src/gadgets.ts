import { createElement, type ReactNode } from "react";

import type { PageDefinition } from "./define";

export type GadgetConfig = Readonly<Record<string, unknown>>;

export type GadgetProps = { config: GadgetConfig };

const NONE: GadgetConfig = {};

let gadgetConfig: GadgetConfig = NONE;

/** Called by the page worker when the host hands over the settings the gadget was placed with. */
export function provideGadgetConfig(config: GadgetConfig | undefined): void {
    gadgetConfig = config ?? NONE;
}

/**
 * The settings of the placed gadget, as the person saved them for the fields its manifest declares. They
 * are the person's input, so a component reads each value defensively. Empty outside a gadget.
 */
export function useGadgetConfig(): GadgetConfig {
    return gadgetConfig;
}

/**
 * Defines the view of a gadget. The key is the file name under `src/gadgets/`; the component gets the
 * settings of the placed gadget, which are also available through `useGadgetConfig`.
 */
export function defineGadget(definition: {
    key: string;
    component: (props: GadgetProps) => ReactNode;
}): PageDefinition {
    const { key, component } = definition;
    return { key, component: () => createElement(component, { config: gadgetConfig }) };
}
