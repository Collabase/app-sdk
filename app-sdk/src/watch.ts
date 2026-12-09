import { MAX_WATCH_TOPICS, type AppRequest, type WatchTopic } from "@getcollabase/app-contract";

import { AppInvokeError, sendRequest } from "./invoke";

type ChangeListener = (topic: WatchTopic) => void;

const listeners = new Map<WatchTopic, Set<ChangeListener>>();

function syncTopics(): void {
    const topics = [...listeners.keys()];
    sendRequest((id): AppRequest => ({ type: "request", id, method: "watch", params: { topics } })).catch(
        () => undefined,
    );
}

/**
 * Calls `onChange` when the host reports that what the person reads under the topic changed
 * (`collection:<name>` or `job:<id>`). The call carries no data: read it again with the usual
 * functions. Returns a function that stops listening; the host stops asking once no topic is left.
 */
export function useWatch(topic: WatchTopic, onChange: ChangeListener): () => void {
    const known = listeners.get(topic);
    if (!known && listeners.size >= MAX_WATCH_TOPICS)
        throw new AppInvokeError("INVALID_REQUEST", `A page watches at most ${MAX_WATCH_TOPICS} topics.`);
    const set = known ?? new Set<ChangeListener>();
    set.add(onChange);
    listeners.set(topic, set);
    if (!known) syncTopics();
    return () => {
        const current = listeners.get(topic);
        if (!current?.delete(onChange)) return;
        if (current.size > 0) return;
        listeners.delete(topic);
        syncTopics();
    };
}

/** Passes a `changed` message of the host on to the listeners of its topic. */
export function dispatchChanged(topic: WatchTopic): void {
    listeners.get(topic)?.forEach((listener) => listener(topic));
}
