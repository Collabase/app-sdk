import { definePage, useSignal as listenForSignal } from "@getcollabase/app-sdk";
import { Card, Chart, Grid, Heading, PageHeader, Stack, Stat, Text } from "@getcollabase/collakit";
import { useCallback, useEffect, useState } from "react";

import { loadCounts, loadOpenTasks, type Counts } from "../ui/calls";

function Home() {
    const [counts, setCounts] = useState<Counts>({ open: 0, done: 0 });
    const [tasks, setTasks] = useState<{ titles: string[]; total: number }>({ titles: [], total: 0 });

    const refresh = useCallback((): void => {
        void loadCounts().then(setCounts);
        void loadOpenTasks().then(setTasks);
    }, []);

    useEffect(refresh, [refresh]);
    // `useSignal` subscribes and returns the unsubscribe function; it is no React hook, so it is aliased.
    // A function tells the open windows with `notify.signal` that something changed; the page reads again.
    useEffect(() => listenForSignal("ideas", refresh), [refresh]);

    return (
        <Stack gap="md">
            <PageHeader title="Capability tour" subtitle="One app that uses every capability" icon="Home" />
            <Grid columns={3} gap="md">
                <Stat label="Open ideas" value={counts.open} />
                <Stat label="Done ideas" value={counts.done} tone="success" />
                <Stat label="Open work items" value={tasks.total} tone="info" />
            </Grid>
            <Card>
                <Chart
                    label="Ideas by status"
                    kind="bar"
                    categories={["Open", "Done"]}
                    series={[{ name: "Ideas", values: [counts.open, counts.done] }]}
                />
            </Card>
            <Card>
                <Stack gap="sm">
                    <Heading level={3}>Open work items (search)</Heading>
                    {tasks.titles.map((title) => (
                        <Text key={title}>{title}</Text>
                    ))}
                </Stack>
            </Card>
        </Stack>
    );
}

export const home = definePage({ key: "home", component: Home });
