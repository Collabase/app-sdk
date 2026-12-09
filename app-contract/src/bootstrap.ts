/** Runs inside the opaque iframe; it must stay self-contained because only its source text is shipped. */
function bootstrap(): void {
    const onMessage = (event: MessageEvent): void => {
        const data: unknown = event.data;
        if (
            typeof data !== "object" ||
            data === null ||
            !("type" in data) ||
            data.type !== "init-port" ||
            !("workerSource" in data) ||
            typeof data.workerSource !== "string"
        )
            return;
        const port = event.ports[0];
        if (!port) return;
        self.removeEventListener("message", onMessage);
        // An opaque origin cannot start a worker from an http address, so the host hands over the source text. A module worker from a blob is refused there too, so it runs as a classic script; the UI bundle has no top-level import or export.
        const url = URL.createObjectURL(new Blob([data.workerSource], { type: "text/javascript" }));
        const worker = new Worker(url);
        worker.postMessage({ type: "port" }, [port]);
    };
    self.addEventListener("message", onMessage);
}

export const HOST_BOOTSTRAP_SOURCE = "(" + bootstrap.toString() + ")()";
