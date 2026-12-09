import { defineExportFormat, defineQueryFunction, exportTextFile } from "@getcollabase/app-sdk/server";

import { listIdeaDocuments, toIdea } from "./ideas-store";

/**
 * A function of the query language: `capability_tour.ideasWithVotes(2)` narrows a work item filter to the items that
 * have an idea with at least that many votes. Ids only narrow: the platform still applies what the person may see.
 */
export const ideasWithVotes = defineQueryFunction(async ({ args }, ctx) => {
    const minimum = Number(args.minVotes);
    const page = await listIdeaDocuments(ctx, {}, { limit: 100 });
    const ids = page.items
        .map(toIdea)
        .filter((idea) => idea.entityId !== "" && idea.votes >= minimum)
        .map((idea) => idea.entityId);
    return { ids: [...new Set(ids)].slice(0, 2000) };
});

function cell(value: string | number | undefined): string {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * Rows arrive in blocks. Every block but the last answers the text so far as `state`; the last one answers the file.
 * A real format would keep `state` small and write long output elsewhere.
 */
export const toCsv = defineExportFormat(({ export: call }) => {
    const header = call.state === null ? [call.fields.map((field) => cell(field.label)).join(",")] : [];
    const lines = call.rows.map((row) => call.fields.map((field) => cell(row.cells[field.key])).join(","));
    const before = typeof call.state === "string" ? [call.state] : header;
    const text = [...before, ...lines].join("\n");
    return call.last ? exportTextFile("rows.csv", text) : { state: text };
});
