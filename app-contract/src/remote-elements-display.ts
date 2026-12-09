import { z } from "zod";

import { OBJECT_LINK_TYPES } from "./object-link-types";

/** The palette names a tag may take; they are the workflow colours of the core, never a CSS value. */
export const TAG_COLORS = [
    "zinc",
    "blue",
    "violet",
    "rose",
    "amber",
    "emerald",
    "cyan",
    "orange",
    "pink",
    "indigo",
    "teal",
    "green",
    "red",
    "yellow",
    "purple",
] as const;

/** The languages a code block highlights; any other reads as plain text. */
export const CODE_LANGUAGES = [
    "bash",
    "css",
    "diff",
    "go",
    "html",
    "java",
    "javascript",
    "json",
    "log",
    "markdown",
    "php",
    "python",
    "rust",
    "sql",
    "tsx",
    "typescript",
    "xml",
    "yaml",
] as const;

/** How a value of a description list reads; the host formats it like the same kind of value in a table. */
export const DESCRIPTION_VALUE_TYPES = ["text", "date", "status", "person", "object"] as const;

const fieldLabel = z.string().min(1).max(200);

const descriptionValue = z.union([
    z.string().max(500),
    z.number().finite(),
    z.boolean(),
    z.strictObject({
        label: z.string().min(1).max(60),
        tone: z.enum(["neutral", "info", "success", "warning", "danger"]).optional(),
    }),
    z.strictObject({ name: z.string().min(1).max(200) }),
    z.strictObject({ type: z.enum(OBJECT_LINK_TYPES), id: z.string().min(1).max(100) }),
]);

/** Elements that show rich text and small pieces of display; they are spread into `REMOTE_ELEMENTS`. */
export const DISPLAY_ELEMENTS = {
    Markdown: {
        props: z.strictObject({
            source: z.string().max(65536),
            size: z.enum(["sm", "md"]).optional(),
        }),
        events: [],
    },
    CodeBlock: {
        props: z.strictObject({
            code: z.string().max(65536),
            language: z.enum(CODE_LANGUAGES).optional(),
            copyable: z.boolean().optional(),
        }),
        events: [],
    },
    Kbd: {
        props: z.strictObject({ keys: z.array(z.string().min(1).max(20)).min(1).max(8) }),
        events: [],
    },
    Spinner: {
        props: z.strictObject({ label: fieldLabel, size: z.enum(["sm", "md", "lg"]).optional() }),
        events: [],
    },
    Tag: {
        props: z.strictObject({
            label: z.string().min(1).max(60),
            color: z.enum(TAG_COLORS).optional(),
            removable: z.boolean().optional(),
        }),
        events: ["remove"],
    },
    Rating: {
        props: z.strictObject({
            label: fieldLabel,
            value: z.number().int().min(0).max(10).optional(),
            max: z.number().int().min(1).max(10).optional(),
            readOnly: z.boolean().optional(),
        }),
        events: ["change"],
    },
    DescriptionList: {
        props: z.strictObject({
            items: z
                .array(
                    z.strictObject({
                        label: fieldLabel,
                        value: descriptionValue,
                        type: z.enum(DESCRIPTION_VALUE_TYPES).optional(),
                    }),
                )
                .min(1)
                .max(50),
        }),
        events: [],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const DISPLAY_EVENT_DETAILS = {
    Rating: { change: z.number().int().min(0).max(10) },
} as const;
