import { definePanel } from "@getcollabase/app-sdk";
import { Card, Stack } from "@getcollabase/collakit";

import { AddIdea } from "../../ui/add-idea";
import { IdeaTable } from "../../ui/idea-table";

/** A panel on a page gets the kind and id of the object, never its title. */
export const pageIdeas = definePanel({
    key: "page-ideas",
    location: "page.panel",
    component: ({ entity }) => (
        <Card>
            <Stack gap="sm">
                <AddIdea entityId={entity.id} />
                <IdeaTable entityId={entity.id} />
            </Stack>
        </Card>
    ),
});
