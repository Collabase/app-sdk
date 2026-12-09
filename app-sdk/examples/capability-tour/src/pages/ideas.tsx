import { definePage, useWatch as watchTopic } from "@getcollabase/app-sdk";
import { Alert, Button, Card, PageHeader, Stack, Text } from "@getcollabase/collakit";
import { useEffect, useState } from "react";

import { loadSummary } from "../ui/calls";
import { AddIdea } from "../ui/add-idea";
import { IdeaTable } from "../ui/idea-table";

function Ideas() {
    const [summary, setSummary] = useState("");
    const [revision, setRevision] = useState(0);

    // `useWatch` subscribes and returns the unsubscribe function; it is no React hook, so it is aliased.
    // A change of the collection tells the page to read again; the notice carries no data.
    useEffect(() => watchTopic("collection:ideas", () => setRevision((value) => value + 1)), []);

    return (
        <Stack gap="md">
            <PageHeader title="Ideas" subtitle="Collect, vote and summarize" icon="ListChecks" />
            <Card>
                <Stack gap="md">
                    <AddIdea />
                    <IdeaTable key={revision} />
                </Stack>
            </Card>
            <Card>
                <Stack gap="sm">
                    <Button variant="secondary" onPress={() => void loadSummary().then(setSummary)}>
                        Summarize
                    </Button>
                    {summary === "" ? null : <Alert tone="info" description={summary} />}
                    <Text tone="muted" size="sm">
                        The summary comes from a model call of the instance and may be empty when AI is switched off.
                    </Text>
                </Stack>
            </Card>
        </Stack>
    );
}

export const ideas = definePage({ key: "ideas", component: Ideas });
