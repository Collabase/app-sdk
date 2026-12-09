import { z } from "zod";

const itemId = z.string().min(1).max(64);
const fieldLabel = z.string().min(1).max(200);
const tone = z.enum(["neutral", "info", "success", "warning", "danger"]);
const shownValue = z.union([z.string().max(100), z.number().finite()]);

export const CHART_KINDS = ["bar", "line", "area", "pie", "gauge", "funnel", "treemap", "flow"] as const;
export const CHART_MAX_CATEGORIES = 200;
export const CHART_MAX_SERIES = 8;
export const STAT_SPARKLINE_MAX = 60;
export const MATRIX_MAX_ROWS = 50;
export const MATRIX_MAX_COLUMNS = 30;
export const MATRIX_MAX_CELLS = 1500;
export const MATRIX_LEGEND_MAX = 5;

/** Charts, figures and matrices from plain data; spread into `REMOTE_ELEMENTS`. */
export const CHART_ELEMENTS = {
    Chart: {
        props: z.strictObject({
            label: fieldLabel,
            kind: z.enum(CHART_KINDS).optional(),
            categories: z.array(z.string().max(100)).min(1).max(CHART_MAX_CATEGORIES),
            series: z
                .array(
                    z.strictObject({
                        name: z.string().min(1).max(100),
                        values: z.array(z.number().finite()).max(CHART_MAX_CATEGORIES),
                    }),
                )
                .min(1)
                .max(CHART_MAX_SERIES),
            legend: z.boolean().optional(),
            /** The full scale of a `gauge`; the first value of the first series is read against it. */
            max: z.number().finite().positive().optional(),
        }),
        events: ["select"],
    },
    Stat: {
        props: z.strictObject({
            label: fieldLabel,
            value: shownValue,
            delta: z.string().min(1).max(40).optional(),
            tone: tone.optional(),
            sparkline: z.array(z.number().finite()).min(2).max(STAT_SPARKLINE_MAX).optional(),
        }),
        events: [],
    },
    Matrix: {
        props: z.strictObject({
            label: fieldLabel,
            rows: z
                .array(z.strictObject({ id: itemId, label: fieldLabel }))
                .min(1)
                .max(MATRIX_MAX_ROWS),
            columns: z
                .array(z.strictObject({ id: itemId, label: fieldLabel }))
                .min(1)
                .max(MATRIX_MAX_COLUMNS),
            cells: z
                .array(z.strictObject({ row: itemId, column: itemId, value: shownValue, tone: tone.optional() }))
                .max(MATRIX_MAX_CELLS),
            legend: z
                .array(z.strictObject({ tone, label: z.string().min(1).max(100) }))
                .max(MATRIX_LEGEND_MAX)
                .optional(),
        }),
        events: ["open"],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const CHART_EVENT_DETAILS = {
    Chart: {
        select: z.strictObject({
            category: z
                .number()
                .int()
                .min(0)
                .max(CHART_MAX_CATEGORIES - 1),
            series: z
                .number()
                .int()
                .min(0)
                .max(CHART_MAX_SERIES - 1),
        }),
    },
    Matrix: { open: z.strictObject({ row: itemId, column: itemId }) },
} as const;
