import {
    defineExportFormat,
    defineMenuItem,
    defineQueryFunction,
    defineServerFunction,
    exportTextFile,
    unwrap,
} from "@getcollabase/app-sdk/server";

type Note = { id: string; text: string };

export const hello = defineServerFunction(async (args: { name?: string }, ctx) => {
    const { values } = unwrap(await ctx.platform.settings.get());
    const greeting = typeof values.greeting === "string" ? values.greeting : "Hello";
    return `${greeting} ${args.name ?? "there"}`;
});

export const addNote = defineServerFunction(async (args: { text: string }, ctx): Promise<Note> => {
    const document = unwrap(
        await ctx.platform.collections.create("notes", { text: args.text, createdOn: new Date().toISOString() }),
    );
    return { id: document.id, text: args.text };
});

export const listNotes = defineServerFunction(async (_args: Record<string, never>, ctx): Promise<Note[]> => {
    const page = unwrap(await ctx.platform.collections.list("notes", { orderBy: "createdOn:desc", limit: 20 }));
    return page.items.map((item) => ({ id: item.id, text: String(item.data.text ?? "") }));
});

export const countNotes = defineMenuItem(async (_args, ctx) => {
    const page = unwrap(await ctx.platform.collections.list("notes", { limit: 100 }));
    return { message: `${page.items.length} notes` };
});

/**
 * A function of the query language: `my_app.pagesWithNotes("todo")` narrows a page filter to the pages that have a
 * note with that text. Ids only narrow: the platform still applies what the person may see.
 */
export const pagesWithNotes = defineQueryFunction(async ({ args }, ctx) => {
    const page = unwrap(await ctx.platform.collections.list("notes", { limit: 100 }));
    const wanted = String(args.text ?? "").toLowerCase();
    const ids = page.items
        .filter((item) => item.entity?.type === "PAGE" && String(item.data.text ?? "").toLowerCase().includes(wanted))
        .flatMap((item) => (item.entity ? [item.entity.id] : []));
    return { ids: [...new Set(ids)].slice(0, 2000) };
});

function cell(value: string | number | undefined): string {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * Rows arrive in blocks. Every block but the last answers the text so far as `state`; the last one answers the file.
 * Keep `state` small: a long export belongs in a collection, not in the state.
 */
export const notesCsv = defineExportFormat(({ export: call }) => {
    const header = call.state === null ? [call.fields.map((field) => cell(field.label)).join(",")] : [];
    const lines = call.rows.map((row) => call.fields.map((field) => cell(row.cells[field.key])).join(","));
    const before = typeof call.state === "string" ? [call.state] : header;
    const text = [...before, ...lines].join("\n");
    return call.last ? exportTextFile("rows.csv", text) : { state: text };
});
