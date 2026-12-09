import type { ReactNode } from "react";

import { withApiClients } from "./api-wiring";
import type { HostServerContext, ServerContext } from "./server-context";

export type PageDefinition = { key: string; component: () => ReactNode };

export type { ServerContext };

export type ServerFunction<A, R> = (args: A, ctx: ServerContext) => R | Promise<R>;

/** A server function as the host calls it: the context still lacks the typed clients of `ctx.api`. */
export type HostServerFunction<A, R> = (args: A, ctx: HostServerContext) => R | Promise<R>;

export function definePage(definition: { key: string; component: () => ReactNode }): PageDefinition {
    return { key: definition.key, component: definition.component };
}

/** Fixes the argument and result types and gives the handler the typed clients on `ctx.api`. */
export function defineServerFunction<A, R>(handler: ServerFunction<A, R>): HostServerFunction<A, R> {
    return (args, ctx) => handler(args, withApiClients(ctx));
}
