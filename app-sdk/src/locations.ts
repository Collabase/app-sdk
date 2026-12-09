import type { BarLocation, LocationEntityKind, MenuLocation } from "@getcollabase/app-contract";

import { withApiClients } from "./api-wiring";
import type { HostServerFunction, ServerFunction } from "./define";

/** What the platform hands to the function of a menu or bar entry: the place and the kind and id of the object. */
export type MenuItemArgs = {
    location: MenuLocation | BarLocation;
    entity: { kind: LocationEntityKind; id: string };
};

/** What a menu function may return: a text shown to the person, or a page of the app to open for the object. */
export type MenuItemResult = { message?: string; navigate?: { pageKey: string } };

/**
 * Types the place and the object the entry was used on and gives the handler the typed clients on `ctx.api`. The function runs as the
 * person and receives no title of the object, so read anything more through `ctx` with the rights of the person.
 */
export type MenuItemFunction = ServerFunction<MenuItemArgs, MenuItemResult | undefined>;

export function defineMenuItem(handler: MenuItemFunction): HostServerFunction<MenuItemArgs, MenuItemResult | undefined> {
    return (args, ctx) => handler(args, withApiClients(ctx));
}
