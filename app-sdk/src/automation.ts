import { platformOutcome, type PlatformOutcome } from "./platform-outcome";
import type { Envelope, JsonValue, PlatformReply } from "./server-context";

export type AutomationEmitInput = {
    /** The `key` of a trigger the manifest declares. */
    trigger: string;
    /** Fields of the `output` the trigger declares; rules see them as variables. */
    payload: Record<string, JsonValue>;
    /** The same key for the same event, so a retry reports it once. A key reused with other content is refused. */
    idempotencyKey: string;
    /** The Space the event happened in; a rule fires only where the app is switched on. Defaults to the Space of the call. */
    spaceId?: string;
    /** The object the event is about, when the trigger names one without an `idKey`. */
    entityRef?: { type: string; id: string };
};

/** `ctx.platform.automation`; reports the triggers the manifest declares. */
export type AutomationApi = {
    /** `accepted` means taken over, not that a rule has run. */
    emit(input: AutomationEmitInput): Promise<PlatformReply<Envelope<{ accepted: boolean }>>>;
};

/**
 * Reports one trigger and answers as a value, so a refused payload (`invalid`), a full rate window
 * (`rate_limited`) or an unknown trigger or a switched-off Space (`failed` with its status) is not an exception.
 */
export async function emitTrigger(
    ctx: { platform: { automation: AutomationApi } },
    input: AutomationEmitInput,
): Promise<PlatformOutcome<{ accepted: boolean }>> {
    return platformOutcome(await ctx.platform.automation.emit(input));
}
