import { platformOutcome, type PlatformOutcome } from "./platform-outcome";
import type { Envelope, PlatformReply } from "./server-context";

/** One text per language; `en` is required and stands in for a language the app left out. */
export type NotifyTexts = { en: string; de?: string; fr?: string; it?: string; gsw?: string };

export type NotifyInput = {
    /** Ids of the people to tell; people who may not use the app or silenced it are passed over. */
    recipients: string[];
    title: NotifyTexts;
    body: NotifyTexts;
    entity?: { type: "TASK" | "PAGE" | "PROJECT"; id: string };
    /** A path inside the app. */
    linkPath?: string;
    /** Counts only with the capability `notify:urgent`. */
    urgent?: boolean;
    /** The same id for the same event, so a retry does not tell people twice. */
    eventId: string;
};

export type NotifyApi = {
    /** Needs the capability `notify`. `accepted` is the number of people told. */
    send(input: NotifyInput): Promise<PlatformReply<Envelope<{ accepted: number }>>>;
    /** Tells the open windows of the people that something behind a topic changed; it carries no data. */
    signal(topic: string, personIds: string[]): Promise<PlatformReply<Envelope<{ accepted: number }>>>;
};

export async function sendNotification(
    ctx: { platform: { notify: NotifyApi } },
    input: NotifyInput,
): Promise<PlatformOutcome<{ accepted: number }>> {
    return platformOutcome(await ctx.platform.notify.send(input));
}

export async function sendSignal(
    ctx: { platform: { notify: NotifyApi } },
    topic: string,
    personIds: string[],
): Promise<PlatformOutcome<{ accepted: number }>> {
    return platformOutcome(await ctx.platform.notify.signal(topic, personIds));
}
