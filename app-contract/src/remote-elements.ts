import type { z } from "zod";

import { OBJECT_LINK_TYPES } from "./object-link-types";
import { AI_ELEMENTS, AI_EVENT_DETAILS } from "./remote-elements-ai";
import { BASIC_ELEMENTS, BASIC_EVENT_DETAILS } from "./remote-elements-basic";
import { CHART_ELEMENTS, CHART_EVENT_DETAILS } from "./remote-elements-charts";
import { DATA_ELEMENTS, DATA_EVENT_DETAILS } from "./remote-elements-data";
import { DISPLAY_ELEMENTS, DISPLAY_EVENT_DETAILS } from "./remote-elements-display";
import { FORM_EXTRA_ELEMENTS, FORM_EXTRA_EVENT_DETAILS } from "./remote-elements-forms-extra";
import { GRAPH_ELEMENTS, GRAPH_EVENT_DETAILS } from "./remote-elements-graph";
import { OBJECT_ELEMENTS, OBJECT_EVENT_DETAILS } from "./remote-elements-objects";
import { OVERLAY_ELEMENTS, OVERLAY_EVENT_DETAILS, OVERLAY_SLOTTED_ELEMENTS } from "./remote-elements-overlay";
import { PICKER_ELEMENTS, PICKER_EVENT_DETAILS } from "./remote-elements-picker";
import { STRUCTURE_ELEMENTS, STRUCTURE_EVENT_DETAILS } from "./remote-elements-structure";

export { OBJECT_LINK_TYPES };
export { DATA_COLUMN_TYPES, REMOTE_EVENT_DETAIL_MAX_BYTES } from "./remote-elements-shared";
export * from "./remote-elements-structure";
export * from "./remote-elements-graph";
export * from "./remote-elements-picker";
export * from "./remote-elements-ai";
export * from "./remote-elements-objects";
export { COMMAND_MAX_ITEMS, COMMAND_QUERY_DEBOUNCE_MS, COMMAND_QUERY_MAX_LENGTH } from "./remote-elements-overlay";
export { TAG_INPUT_MAX_ITEMS, TAG_INPUT_MAX_LENGTH } from "./remote-elements-forms-extra";

/**
 * The elements apps may use: one entry per element with the strict schema of its props and the events
 * it can send. A new element is one entry in a `remote-elements-*.ts` group, one name in
 * `REMOTE_ELEMENT_NAMES`, one host adapter and one export in `@getcollabase/collakit`; elements only
 * grow, a prop is added as optional.
 */
export const REMOTE_ELEMENTS = {
    ...BASIC_ELEMENTS,
    ...DATA_ELEMENTS,
    ...STRUCTURE_ELEMENTS,
    ...GRAPH_ELEMENTS,
    ...CHART_ELEMENTS,
    ...DISPLAY_ELEMENTS,
    ...OVERLAY_ELEMENTS,
    ...FORM_EXTRA_ELEMENTS,
    ...PICKER_ELEMENTS,
    ...AI_ELEMENTS,
    ...OBJECT_ELEMENTS,
} as const;

/**
 * The value an event carries to the app, per element and event. An event not listed here carries none.
 * The host drops a value that breaks its schema or passes `REMOTE_EVENT_DETAIL_MAX_BYTES`.
 */
export const REMOTE_EVENT_DETAILS = {
    ...BASIC_EVENT_DETAILS,
    ...DATA_EVENT_DETAILS,
    ...STRUCTURE_EVENT_DETAILS,
    ...GRAPH_EVENT_DETAILS,
    ...CHART_EVENT_DETAILS,
    ...DISPLAY_EVENT_DETAILS,
    ...OVERLAY_EVENT_DETAILS,
    ...FORM_EXTRA_EVENT_DETAILS,
    ...PICKER_EVENT_DETAILS,
    ...AI_EVENT_DETAILS,
    ...OBJECT_EVENT_DETAILS,
} as const satisfies Partial<Record<RemoteElementName, Readonly<Record<string, z.ZodType>>>>;

const DETAIL_SCHEMAS: ReadonlyMap<string, Readonly<Record<string, z.ZodType>>> = new Map(
    Object.entries(REMOTE_EVENT_DETAILS),
);

/** The schema of the value one event carries, or `undefined` when the event carries none. */
export function eventDetailSchema(name: RemoteElementName, event: string): z.ZodType | undefined {
    const schemas = DETAIL_SCHEMAS.get(name);
    return schemas && Object.hasOwn(schemas, event) ? schemas[event] : undefined;
}

/** Elements whose direct children with a `slot` attribute are content parts, not plain children. */
export const REMOTE_SLOTTED_ELEMENTS: ReadonlySet<RemoteElementName> = new Set([
    "Tabs",
    "Accordion",
    ...OVERLAY_SLOTTED_ELEMENTS,
]);

export const REMOTE_ELEMENT_NAMES = [
    "Stack",
    "Heading",
    "Text",
    "Button",
    "Card",
    "Inline",
    "Grid",
    "Section",
    "Separator",
    "Badge",
    "StatusPill",
    "Link",
    "Icon",
    "IconButton",
    "DropdownMenu",
    "Dialog",
    "Tabs",
    "Tooltip",
    "TextField",
    "TextArea",
    "Select",
    "Checkbox",
    "Switch",
    "DatePicker",
    "PersonPicker",
    "Table",
    "Chart",
    "Avatar",
    "Skeleton",
    "EmptyState",
    "Progress",
    "Emoji",
    "ObjectLink",
    "RecordTable",
    "List",
    "Board",
    "Calendar",
    "Timeline",
    "Tree",
    "Graph",
    "RelationGraph",
    "Stat",
    "Matrix",
    "Alert",
    "Banner",
    "HeroBanner",
    "PageHeader",
    "SectionHeader",
    "Breadcrumb",
    "Accordion",
    "Markdown",
    "CodeBlock",
    "Kbd",
    "Spinner",
    "Tag",
    "Rating",
    "DescriptionList",
    "Popover",
    "HoverCard",
    "ContextMenu",
    "Command",
    "ToggleGroup",
    "ButtonGroup",
    "RadioGroup",
    "Slider",
    "NumberField",
    "TagInput",
    "DateRangePicker",
    "TimePicker",
    "FormField",
    "ObjectPicker",
    "Sources",
    "InlineCitation",
    "Reasoning",
    "ChainOfThought",
    "AiMark",
    "Suggestion",
    "Message",
    "PersonChip",
    "TypeGlyph",
    "TrafficLight",
    "WorkItemCard",
    "AttachmentPreview",
    "JsonTree",
] as const satisfies readonly (keyof typeof REMOTE_ELEMENTS)[];

export type RemoteElementName = (typeof REMOTE_ELEMENT_NAMES)[number];
