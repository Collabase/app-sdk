import type { Envelope, JsonValue, PlatformReply } from "./server-context";

/** The kinds of object an app can attach values to. */
export type EntityPropertyType = "TASK" | "PAGE" | "PROJECT";

/**
 * `ctx.platform.entityProperties`: values the app keeps on an object of Collabase. The person must see the
 * object to read and may edit it to write; a key belongs to the app and no other app can reach it.
 */
export type EntityPropertiesApi = {
    /** The value, or `null` when the key holds none. */
    get(
        entityType: EntityPropertyType,
        entityId: string,
        key: string,
    ): Promise<PlatformReply<Envelope<{ value: JsonValue } | null>>>;
    put(
        entityType: EntityPropertyType,
        entityId: string,
        key: string,
        value: JsonValue,
    ): Promise<PlatformReply<Envelope<{ value: JsonValue }>>>;
    delete(
        entityType: EntityPropertyType,
        entityId: string,
        key: string,
    ): Promise<PlatformReply<Envelope<{ deleted: boolean }>>>;
};
