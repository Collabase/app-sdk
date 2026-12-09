import { createElement, type ReactNode } from "react";

import type { PageDefinition } from "./define";
import { currentObjectIds } from "./panels";

export type ReportProps = { projectId: string };

/**
 * Defines the view of a report type. The key is the page key and the `view` of the declaration in
 * `src/report-types/`; the component gets the id of the project, never its title. Without a project it renders nothing.
 */
export function defineReportType(definition: {
    key: string;
    component: (props: ReportProps) => ReactNode;
}): PageDefinition {
    const { key, component } = definition;
    return {
        key,
        component: () => {
            const { projectId } = currentObjectIds();
            return projectId === undefined ? null : createElement(component, { projectId });
        },
    };
}
