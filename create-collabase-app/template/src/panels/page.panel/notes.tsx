import { Card, Stack, Text, definePanel, invoke } from "@getcollabase/app-sdk";
import { useEffect, useState } from "react";

function Notes({ entity }: { entity: { kind: "PAGE"; id: string } }) {
    const [notes, setNotes] = useState<string[]>([]);

    useEffect(() => {
        void invoke("listNotes", {}).then((value) =>
            setNotes(Array.isArray(value) ? value.map((note) => String(note.text)) : []),
        );
    }, [entity.id]);

    return (
        <Card>
            <Stack gap="sm">
                {notes.length === 0 ? <Text>No notes yet.</Text> : notes.map((note) => <Text key={note}>{note}</Text>)}
            </Stack>
        </Card>
    );
}

export const notes = definePanel({ key: "notes", location: "page.panel", component: Notes });
