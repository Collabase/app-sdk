import { Button, Inline, TextField } from "@getcollabase/collakit";
import { useState } from "react";

import { addIdea } from "./calls";

export function AddIdea({ entityId }: { entityId?: string }) {
    const [title, setTitle] = useState("");
    const submit = (): void => {
        if (title.trim() === "") return;
        void addIdea(title, entityId).then(() => setTitle(""));
    };
    return (
        <Inline gap="sm" align="end">
            <TextField label="New idea" value={title} onChange={setTitle} />
            <Button onPress={submit}>Add idea</Button>
        </Inline>
    );
}
