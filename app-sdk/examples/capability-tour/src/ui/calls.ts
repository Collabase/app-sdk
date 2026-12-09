import { invoke } from "@getcollabase/app-sdk";

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

export type Counts = { open: number; done: number };

/** Pages reach the server only through `invoke`, which answers `unknown`: each call narrows the answer itself. */
export async function loadCounts(): Promise<Counts> {
    const [open, done] = await Promise.all([
        invoke("listIdeas", { status: "open", limit: 50 }),
        invoke("listIdeas", { status: "done", limit: 50 }),
    ]);
    const size = (answer: unknown): number => (isRecord(answer) && Array.isArray(answer.rows) ? answer.rows.length : 0);
    return { open: size(open), done: size(done) };
}

export async function loadOpenTasks(): Promise<{ titles: string[]; total: number }> {
    const answer = await invoke("openTasks", {});
    if (!isRecord(answer) || !Array.isArray(answer.titles)) return { titles: [], total: 0 };
    return {
        titles: answer.titles.map(String),
        total: typeof answer.total === "number" ? answer.total : answer.titles.length,
    };
}

export async function loadSummary(): Promise<string> {
    const answer = await invoke("summarizeIdeas", {});
    return isRecord(answer) && typeof answer.text === "string" ? answer.text : "";
}

export async function addIdea(title: string, entityId?: string): Promise<void> {
    await invoke("addIdea", { title, ...(entityId ? { entityId } : {}) });
}

export async function voteIdea(id: string): Promise<void> {
    await invoke("voteIdea", { id });
}
