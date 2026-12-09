import { definePanel } from "@getcollabase/app-sdk";
import { Card } from "@getcollabase/collakit";

import { IdeaTable } from "../../ui/idea-table";

export const projectIdeas = definePanel({
    key: "project-ideas",
    location: "project.panel",
    component: ({ entity }) => (
        <Card>
            <IdeaTable entityId={entity.id} />
        </Card>
    ),
});
