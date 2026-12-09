import type { SignalTopic } from "@getcollabase/app-contract";

type SignalListener = (topic: SignalTopic) => void;

const listeners = new Map<SignalTopic, Set<SignalListener>>();

/**
 * Calls `onSignal` when an app function told the people with an open window that something behind
 * the topic changed (`ctx.platform.notify.signal`). The call carries no data: read it again with the
 * usual functions. Returns a function that stops listening.
 */
export function useSignal(topic: SignalTopic, onSignal: SignalListener): () => void {
    const set = listeners.get(topic) ?? new Set<SignalListener>();
    set.add(onSignal);
    listeners.set(topic, set);
    return () => {
        const current = listeners.get(topic);
        if (!current?.delete(onSignal)) return;
        if (current.size === 0) listeners.delete(topic);
    };
}

/** Passes a `signal` message of the host on to the listeners of its topic. */
export function dispatchSignal(topic: SignalTopic): void {
    listeners.get(topic)?.forEach((listener) => listener(topic));
}
