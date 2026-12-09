import { definePage, useObjectIds } from "@getcollabase/app-sdk";
import { Card, Stack } from "@getcollabase/collakit";

import { IdeaTable } from "../ui/idea-table";

/** The work item panel is the page with the key `task-ideas`; `src/panels/task-ideas.json` declares it. */
function TaskIdeas() {
    const { taskId } = useObjectIds();
    return (
        <Card>
            <Stack gap="sm">
                <IdeaTable entityId={taskId} />
            </Stack>
        </Card>
    );
}

export const taskIdeas = definePage({ key: "task-ideas", component: TaskIdeas });
