import { z } from "zod";

const nodeId = z.string().min(1).max(100);
const fieldLabel = z.string().min(1).max(200);
const tone = z.enum(["neutral", "info", "success", "warning", "danger"]);

export const GRAPH_MAX_NODES = 300;
export const GRAPH_MAX_EDGES = 600;
export const GRAPH_LAYOUTS = ["vertical", "horizontal"] as const;
export const RELATION_GRAPH_SUBJECT_TYPES = ["TASK", "REGISTRY_OBJECT", "PAGE", "TEST_CASE"] as const;
export const RELATION_GRAPH_MIN_DEPTH = 1;
export const RELATION_GRAPH_MAX_DEPTH = 3;
export const RELATION_GRAPH_KINDS = ["task", "page", "registryObject", "testCase"] as const;

const subjectType = z.enum(RELATION_GRAPH_SUBJECT_TYPES);

/** One node of a graph the app draws itself; `kind` is a short caption such as "Risk". */
export const graphNodeSchema = z.strictObject({
    id: nodeId,
    label: fieldLabel,
    kind: z.string().min(1).max(40).optional(),
    tone: tone.optional(),
});

export const graphEdgeSchema = z.strictObject({
    from: nodeId,
    to: nodeId,
    label: z.string().min(1).max(100).optional(),
});

/** The core object a relation graph starts from. */
export const relationGraphSubjectSchema = z.strictObject({ type: subjectType, id: nodeId });

/**
 * What `GET /api/apps/[appId]/relation-graph` answers: only objects the person may open. `truncated`
 * says that the node limit cut the graph short, never how much is hidden.
 */
export const relationGraphAnswerSchema = z.strictObject({
    nodes: z
        .array(
            z.strictObject({
                id: z.string().min(1).max(140),
                label: fieldLabel,
                kind: z.enum(RELATION_GRAPH_KINDS),
                ref: relationGraphSubjectSchema,
            }),
        )
        .max(GRAPH_MAX_NODES),
    edges: z
        .array(
            z.strictObject({
                from: z.string().min(1).max(140),
                to: z.string().min(1).max(140),
                label: z.string().min(1).max(100).optional(),
            }),
        )
        .max(GRAPH_MAX_EDGES),
    truncated: z.boolean(),
});

export type RelationGraphAnswer = z.output<typeof relationGraphAnswerSchema>;

/** Relations between nodes; spread into `REMOTE_ELEMENTS`. */
export const GRAPH_ELEMENTS = {
    Graph: {
        props: z.strictObject({
            label: fieldLabel,
            nodes: z.array(graphNodeSchema).max(GRAPH_MAX_NODES),
            edges: z.array(graphEdgeSchema).max(GRAPH_MAX_EDGES),
            layout: z.enum(GRAPH_LAYOUTS).optional(),
        }),
        events: ["open"],
    },
    RelationGraph: {
        props: z.strictObject({
            label: fieldLabel,
            subject: relationGraphSubjectSchema,
            depth: z.number().int().min(RELATION_GRAPH_MIN_DEPTH).max(RELATION_GRAPH_MAX_DEPTH).optional(),
        }),
        events: ["open"],
    },
} as const;

/** The value an event of these elements carries back to the app. */
export const GRAPH_EVENT_DETAILS = {
    Graph: { open: nodeId },
    RelationGraph: { open: relationGraphSubjectSchema },
} as const;
