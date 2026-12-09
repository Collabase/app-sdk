import { Button, Card, Heading, Stack, Text, definePage, invoke } from "@getcollabase/app-sdk";
import { useState } from "react";

function Home() {
    const [message, setMessage] = useState("");
    const [notes, setNotes] = useState<string[]>([]);

    const sayHello = () => invoke("hello", { name: "Collabase" }).then((value) => setMessage(String(value)));
    const loadNotes = () =>
        invoke("listNotes", {}).then((value) =>
            setNotes(Array.isArray(value) ? value.map((note) => String(note.text)) : []),
        );
    const addNote = () => invoke("addNote", { text: `Note ${notes.length + 1}` }).then(loadNotes);

    return (
        <Card>
            <Stack gap="md">
                <Heading level={2}>{"{{name}}"}</Heading>
                <Text>{message}</Text>
                <Button onPress={() => void sayHello()}>Say hello</Button>
                <Button onPress={() => void addNote()}>Add a note</Button>
                <Button onPress={() => void loadNotes()}>Show notes</Button>
                {notes.map((note, index) => (
                    <Text key={index}>{note}</Text>
                ))}
            </Stack>
        </Card>
    );
}

export const home = definePage({ key: "home", component: Home });
