import "./polyfill";

import { REMOTE_ELEMENTS, type RemoteElementName } from "@getcollabase/app-contract";
import { createRemoteElement } from "@remote-dom/core/elements";
import { createRemoteComponent } from "@remote-dom/react";
import { createElement, type ComponentType, type ReactElement, type ReactNode } from "react";
import type { z } from "zod";

import { tagFromName } from "./tags";

type Props<Name extends RemoteElementName> = z.input<(typeof REMOTE_ELEMENTS)[Name]["props"]>;
type WithChildren<P> = P & { children?: ReactNode };

function defineRemote(name: RemoteElementName): string {
    const tag = tagFromName(name);
    if (customElements.get(tag)) return tag;
    const definition = REMOTE_ELEMENTS[name];
    customElements.define(
        tag,
        createRemoteElement({
            properties: Object.keys(definition.props.shape),
            events: [...definition.events],
        }),
    );
    return tag;
}

/** The registry lookup in `defineRemote` makes the tag known; the guard tells the types so. */
function isDefinedTag(tag: string): tag is keyof HTMLElementTagNameMap {
    return customElements.get(tag) !== undefined;
}

/** `@remote-dom/react` ships its own React types, so its component type is narrowed through a guard. */
function isComponent(value: unknown): value is ComponentType<Record<string, unknown>> {
    return typeof value === "function" || (typeof value === "object" && value !== null);
}

function remoteComponent(name: RemoteElementName): (props: Record<string, unknown>) => ReactElement {
    const tag = defineRemote(name);
    if (!isDefinedTag(tag)) throw new Error(`The element ${tag} is not defined.`);
    const Component: unknown = createRemoteComponent(tag, undefined, { eventProps: { onPress: { event: "press" } } });
    if (!isComponent(Component)) throw new Error(`The component for ${tag} could not be created.`);
    const Resolved = Component;
    function RemoteElementComponent(props: Record<string, unknown>): ReactElement {
        return createElement(Resolved, props);
    }
    return RemoteElementComponent;
}

const StackElement = remoteComponent("Stack");
const HeadingElement = remoteComponent("Heading");
const TextElement = remoteComponent("Text");
const ButtonElement = remoteComponent("Button");
const CardElement = remoteComponent("Card");

export type ButtonProps = WithChildren<Props<"Button"> & { onPress?: () => void }>;

export function Stack(props: WithChildren<Props<"Stack">>): ReactElement {
    return StackElement(props);
}

export function Heading(props: WithChildren<Props<"Heading">>): ReactElement {
    return HeadingElement(props);
}

export function Text(props: WithChildren<Props<"Text">>): ReactElement {
    return TextElement(props);
}

export function Button(props: ButtonProps): ReactElement {
    return ButtonElement(props);
}

export function Card(props: WithChildren<Props<"Card">>): ReactElement {
    return CardElement(props);
}
