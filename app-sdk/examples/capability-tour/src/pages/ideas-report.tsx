import { defineReportType } from "@getcollabase/app-sdk";
import { Card, Heading, Stack, Text } from "@getcollabase/collakit";

import { IdeaTable } from "../ui/idea-table";

/** The view of a report type: the component gets the project id and nothing else, and the browser prints it. */
function IdeasReport({ projectId }: { projectId: string }) {
    return (
        <Card>
            <Stack gap="md">
                <Heading level={2}>Ideas</Heading>
                <Text tone="muted">{`Project ${projectId}`}</Text>
                <IdeaTable entityId={projectId} />
            </Stack>
        </Card>
    );
}

export const ideasReport = defineReportType({ key: "ideas-report", component: IdeasReport });
