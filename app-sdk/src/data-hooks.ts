import { useCallback, useEffect, useRef, useState } from "react";

import type { WatchTopic } from "@getcollabase/app-contract";

import { invoke } from "./invoke";
import { useWatch as watchTopic } from "./watch";

export type ServerDataState<R> =
    | { status: "loading" }
    | { status: "error"; error: Error }
    | { status: "ready"; data: R };

export type ServerData<R> = ServerDataState<R> & {
    /** Reads the data again; the state keeps the old data until the new answer arrives. */
    reload: () => void;
};

export type ServerDataOptions<R> = {
    /** Checks the answer of the function, so the type of `data` is a promise the page can rely on. */
    schema: { parse: (value: unknown) => R };
    /** Topics such as `collection:runs`; the data is read again when the host reports a change. */
    watch?: readonly WatchTopic[];
};

function asError(value: unknown): Error {
    return value instanceof Error ? value : new Error(String(value));
}

/**
 * Reads data through a server function of the app and keeps it fresh. A page reaches collections, the key-value
 * store and the settings only through such a function, which reads them with `ctx.platform`; this hook is the
 * page side of that call. An answer that arrives after the arguments changed is dropped.
 */
export function useServerData<R>(fn: string, args: unknown, options: ServerDataOptions<R>): ServerData<R> {
    const argsKey = JSON.stringify(args ?? null);
    const requestKey = `${fn}\n${argsKey}`;
    const [answer, setAnswer] = useState<{ key: string; state: ServerDataState<R> } | null>(null);
    const run = useRef(0);
    const latest = useRef({ args, schema: options.schema });
    const watchKey = (options.watch ?? []).join("\n");

    useEffect(() => {
        latest.current = { args, schema: options.schema };
    });

    const load = useCallback((): void => {
        run.current += 1;
        const current = run.current;
        invoke(fn, latest.current.args, latest.current.schema).then(
            (data) => {
                if (current === run.current) setAnswer({ key: requestKey, state: { status: "ready", data } });
            },
            (error: unknown) => {
                if (current === run.current)
                    setAnswer({ key: requestKey, state: { status: "error", error: asError(error) } });
            },
        );
    }, [fn, requestKey]);

    useEffect(() => {
        load();
        return () => {
            run.current += 1;
        };
    }, [load]);

    useEffect(() => {
        const topics = watchKey === "" ? [] : watchKey.split("\n");
        const stops = topics.map((topic) => watchTopic(topic, load));
        return () => stops.forEach((stop) => stop());
    }, [watchKey, load]);

    const state: ServerDataState<R> = answer?.key === requestKey ? answer.state : { status: "loading" };
    return { ...state, reload: load };
}

/** `useServerData` for a function that reads a collection: it reads again whenever the collection changes. */
export function useCollectionData<R>(
    fn: string,
    collection: string,
    args: unknown,
    schema: ServerDataOptions<R>["schema"],
): ServerData<R> {
    return useServerData(fn, args, { schema, watch: [`collection:${collection}`] });
}
