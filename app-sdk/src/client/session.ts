import type { Transport } from "./http";
import type { AppClientResult, CreateSessionInput } from "./types";

export async function createSession(
    transport: Transport,
    input: CreateSessionInput,
): Promise<AppClientResult<{ sessionId: string }>> {
    const result = await transport.json<{ sessionId: string }>({
        method: "POST",
        path: "/sessions",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        requireSession: false,
    });
    if (result.ok) transport.setSession(result.value.sessionId);
    return result;
}
