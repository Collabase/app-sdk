import { Card, Heading, Stack, Text, defineReportType, invoke } from "@getcollabase/app-sdk";
import { useEffect, useState } from "react";

/** The view of a report type: the component gets the project id and nothing else, and the browser prints it. */
function NotesReport({ projectId }: { projectId: string }) {
    const [notes, setNotes] = useState<string[]>([]);

    useEffect(() => {
        void invoke("listNotes", {}).then((value) =>
            setNotes(Array.isArray(value) ? value.map((note) => String(note.text)) : []),
        );
    }, [projectId]);

    return (
        <Card>
            <Stack gap="sm">
                <Heading level={2}>Notes</Heading>
                <Text>{`Project ${projectId}: ${notes.length} notes`}</Text>
                {notes.map((note, index) => (
                    <Text key={index}>{note}</Text>
                ))}
            </Stack>
        </Card>
    );
}

export const notesReport = defineReportType({ key: "notes-report", component: NotesReport });
