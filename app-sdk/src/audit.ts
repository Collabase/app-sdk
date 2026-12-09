import { platformOutcome, type PlatformOutcome } from "./platform-outcome";
import type { Envelope, JsonValue, PlatformReply } from "./server-context";

export type AuditEntry = {
    /** Kebab case, up to 64 characters. The host stores it as a detail of its own fixed action. */
    action: string;
    /** A technical description of up to 300 characters; no content, names, addresses or secrets. */
    summary: string;
    entityRef?: { type: string; id: string };
    /** A JSON object of up to 4 KB without personal data. */
    details?: Record<string, JsonValue>;
};

/** `ctx.platform.audit`; needs the capability `audit`. */
export type AuditApi = {
    record(entry: AuditEntry): Promise<PlatformReply<Envelope<{ ok: boolean }>>>;
};

/** Writes one audit entry and answers as a value, so a missing capability or a full rate window is not an exception. */
export async function recordAudit(
    ctx: { platform: { audit: AuditApi } },
    entry: AuditEntry,
): Promise<PlatformOutcome<{ ok: boolean }>> {
    return platformOutcome(await ctx.platform.audit.record(entry));
}
