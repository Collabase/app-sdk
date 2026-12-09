import { z } from "zod";

/** Topics one window watches at once; the same limit holds for the host route. */
export const MAX_WATCH_TOPICS = 10;

const TOPIC_NAME = "[A-Za-z0-9][A-Za-z0-9_.-]{0,63}";

/** `collection:<name>` or `job:<id>`; the host reads either with the rights of the person. */
export const watchTopicSchema = z
    .string()
    .max(80)
    .regex(new RegExp(`^(collection|job):${TOPIC_NAME}$`));

export const watchTopicsSchema = z.array(watchTopicSchema).max(MAX_WATCH_TOPICS);

export type WatchTopic = z.infer<typeof watchTopicSchema>;

/** Splits a valid topic into its kind and name. */
export function parseWatchTopic(topic: WatchTopic): { kind: "collection" | "job"; name: string } {
    const separator = topic.indexOf(":");
    const kind = topic.slice(0, separator) === "job" ? "job" : "collection";
    return { kind, name: topic.slice(separator + 1) };
}

/** A topic an app names in a signal to the open windows of people; the host passes it on unchanged. */
export const signalTopicSchema = z
    .string()
    .min(1)
    .max(80)
    .regex(/^[A-Za-z0-9][A-Za-z0-9_.:-]*$/);

export type SignalTopic = z.infer<typeof signalTopicSchema>;
