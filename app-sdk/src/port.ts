import { hostToAppMessageSchema, type AppToHostMessage } from "@getcollabase/app-contract";

import type { PageDefinition } from "./define";
import { bindPort, settleResponse } from "./invoke";
import { provideGadgetConfig } from "./gadgets";
import { mountPage } from "./mount";
import { provideObjectIds } from "./panels";
import { createRemoteChannel } from "./remote-channel";
import { dispatchSignal } from "./signal";
import { dispatchChanged } from "./watch";

type VersionListener = (version: string) => void;

const versionListeners = new Set<VersionListener>();

/** Calls the handler when the host reports a new platform version; returns a function that stops it. */
export function onVersionChanged(listener: VersionListener): () => void {
    versionListeners.add(listener);
    return () => versionListeners.delete(listener);
}

function post(port: MessagePort, message: AppToHostMessage): void {
    port.postMessage(message);
}

/** Serves one page over the port: it waits for `init`, mounts the page and answers `ready`. */
export function runPageSession(port: MessagePort, pages: readonly PageDefinition[]): void {
    const channel = createRemoteChannel((payload) => post(port, { type: "remote", payload }));
    let unmount: (() => void) | null = null;
    bindPort(port);

    port.onmessage = (event: MessageEvent): void => {
        const message = hostToAppMessageSchema.safeParse(event.data);
        if (!message.success) return;
        const data = message.data;
        if (data.type === "response") return settleResponse(data);
        if (data.type === "remote") return channel.dispatch(data.payload);
        if (data.type === "changed") return dispatchChanged(data.topic);
        if (data.type === "signal") return dispatchSignal(data.topic);
        if (data.type === "versionChanged") return versionListeners.forEach((listener) => listener(data.version));
        if (data.type !== "init" || unmount !== null) return;
        const page = pages.find((candidate) => candidate.key === data.context.entry.pageKey);
        if (!page) return;
        provideObjectIds(data.context.objectIds);
        provideGadgetConfig(data.context.entry.config);
        unmount = mountPage(page, channel);
        post(port, { type: "ready" });
    };
}

/** Entry point of an app worker: waits for the bootstrap to hand over the port, then serves the pages. */
export function startPageWorker(pages: readonly PageDefinition[]): void {
    const onMessage = (event: MessageEvent): void => {
        const data: unknown = event.data;
        const port = event.ports[0];
        if (typeof data !== "object" || data === null || !("type" in data) || data.type !== "port" || !port) return;
        self.removeEventListener("message", onMessage);
        runPageSession(port, pages);
    };
    self.addEventListener("message", onMessage);
}
