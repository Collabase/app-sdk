import {
    MUTATION_TYPE_INSERT_CHILD,
    MUTATION_TYPE_UPDATE_PROPERTY,
    UPDATE_PROPERTY_TYPE_EVENT_LISTENER,
} from "@remote-dom/core";
import type { RemoteConnection } from "@remote-dom/core/elements";
import { z } from "zod";

/** Marker that stands in for an event listener, because functions cannot cross a MessagePort. */
const LISTENER_MARKER_KEY = "$event";

export const remoteEventFrameSchema = z.strictObject({
    kind: z.literal("event"),
    listener: z.string().min(1).max(64),
    detail: z.json().optional(),
});

type Listener = (detail: unknown) => void;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export type RemoteChannel = {
    connection: RemoteConnection;
    dispatch: (frame: unknown) => void;
};

/**
 * Connects the remote tree to the host: mutation records leave as `remote` frames with every
 * listener replaced by a marker, and an `event` frame calls the listener behind a marker.
 * The id of a listener is its node and event, so a replaced listener overwrites the old one.
 */
export function createRemoteChannel(send: (payload: unknown) => void): RemoteChannel {
    const listeners = new Map<string, Listener>();

    const mark = (nodeId: string, event: string, listener: unknown): unknown => {
        const id = `${nodeId}:${event}`;
        if (typeof listener !== "function") {
            listeners.delete(id);
            return undefined;
        }
        listeners.set(id, (detail) => listener(detail));
        return { [LISTENER_MARKER_KEY]: id };
    };

    const encodeNode = (node: unknown): unknown => {
        if (!isRecord(node)) return node;
        const children = Array.isArray(node.children) ? node.children.map(encodeNode) : node.children;
        if (!isRecord(node.eventListeners) || typeof node.id !== "string") return { ...node, children };
        const nodeId = node.id;
        const eventListeners = Object.fromEntries(
            Object.entries(node.eventListeners).map(([event, listener]) => [event, mark(nodeId, event, listener)]),
        );
        return { ...node, children, eventListeners };
    };

    const encodeRecord = (record: unknown): unknown => {
        if (!Array.isArray(record)) return record;
        if (record[0] === MUTATION_TYPE_INSERT_CHILD) return [record[0], record[1], encodeNode(record[2]), record[3]];
        if (record[0] === MUTATION_TYPE_UPDATE_PROPERTY && record[4] === UPDATE_PROPERTY_TYPE_EVENT_LISTENER) {
            return [record[0], record[1], record[2], mark(String(record[1]), String(record[2]), record[3]), record[4]];
        }
        return record;
    };

    const connection: RemoteConnection = {
        mutate: (records) => send({ kind: "mutate", records: records.map(encodeRecord) }),
        call: () => undefined,
    };

    const dispatch = (frame: unknown): void => {
        const parsed = remoteEventFrameSchema.safeParse(frame);
        if (!parsed.success) return;
        listeners.get(parsed.data.listener)?.(parsed.data.detail);
    };

    return { connection, dispatch };
}
