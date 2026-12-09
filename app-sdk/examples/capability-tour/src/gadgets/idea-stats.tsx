import { defineGadget, type GadgetProps } from "@getcollabase/app-sdk";
import { Stat } from "@getcollabase/collakit";
import { useEffect, useState } from "react";

import { loadCounts } from "../ui/calls";

function IdeaStats({ config }: GadgetProps) {
    // The settings of a placed gadget are the input of a person, so each value is read defensively.
    const status = config.status === "done" ? "done" : "open";
    const [value, setValue] = useState(0);
    useEffect(() => {
        void loadCounts().then((counts) => setValue(counts[status]));
    }, [status]);
    return <Stat label={status === "done" ? "Done ideas" : "Open ideas"} value={value} />;
}

export const ideaStats = defineGadget({ key: "idea-stats", component: IdeaStats });
