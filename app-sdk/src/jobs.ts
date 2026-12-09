import type { JsonValue } from "./server-context";

/** The envelope a job function receives for one segment; `segmentId` is the same for every try of that segment. */
export type JobSegmentArgs = {
    job: { id: string; key: string; attempt: number; segmentId: string; checkpoint: JsonValue; args: JsonValue };
};

export type JobContinue = {
    continue: true;
    checkpoint: JsonValue;
    progress: number;
    progressLabel?: string;
    delayMs?: number;
};

export type JobDone = { done: true; result?: JsonValue };

/** Ends the segment and asks for the next one with this state. It only builds the answer and has no side effect. */
export function checkpoint(
    state: JsonValue,
    progress: number,
    options: { label?: string; delayMs?: number } = {},
): JobContinue {
    return {
        continue: true,
        checkpoint: state,
        progress,
        ...(options.label === undefined ? {} : { progressLabel: options.label }),
        ...(options.delayMs === undefined ? {} : { delayMs: options.delayMs }),
    };
}

/** Ends the job with an optional result. */
export function done(result?: JsonValue): JobDone {
    return result === undefined ? { done: true } : { done: true, result };
}
