import { RecordTable } from "@getcollabase/collakit";

import { voteIdea } from "./calls";

/**
 * A table whose rows come from the server function `listIdeas`. The host reads the pages and sorts them; the app only
 * names the columns and handles the row action.
 */
export function IdeaTable({ status, entityId }: { status?: string; entityId?: string }) {
    return (
        <RecordTable
            label="Ideas"
            columns={[
                { key: "title", label: "Title", type: "text" },
                { key: "status", label: "Status", type: "text" },
                { key: "votes", label: "Votes", type: "number" },
                { key: "ownerId", label: "Owner", type: "person" },
            ]}
            source={{
                kind: "function",
                fn: "listIdeas",
                args: { ...(status ? { status } : {}), ...(entityId ? { entityId } : {}) },
            }}
            rowActions={[{ id: "vote", label: "Vote" }]}
            empty={{ title: "No ideas yet", description: "Add one above or turn a work item into an idea." }}
            onRowAction={({ rowId, action }) => {
                if (action === "vote") void voteIdea(rowId);
            }}
        />
    );
}
