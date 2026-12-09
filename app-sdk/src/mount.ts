import "./polyfill";

import { RemoteRootElement } from "@remote-dom/core/elements";
import { createElement } from "react";
import { createRoot } from "react-dom/client";

import type { PageDefinition } from "./define";
import type { RemoteChannel } from "./remote-channel";

// Only exists inside the worker: the host receives the children under its own root id. The name must not
// start with `cb-`, which the upload check reserves for contract elements.
const ROOT_TAG = "remote-root";

/** Renders the page into a remote root connected to the host and returns a function that removes it. */
export function mountPage(page: PageDefinition, channel: RemoteChannel): () => void {
    if (!customElements.get(ROOT_TAG)) customElements.define(ROOT_TAG, RemoteRootElement);
    const element = document.createElement(ROOT_TAG);
    if (!(element instanceof RemoteRootElement)) throw new Error("The remote root element is not defined.");
    element.connect(channel.connection);
    const root = createRoot(element);
    root.render(createElement(page.component));
    return () => root.unmount();
}
