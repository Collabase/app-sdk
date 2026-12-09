/** Runs inside the opaque iframe; it must stay self-contained because only its source text is shipped. */
function bootstrap(): void {
    const onMessage = (event: MessageEvent): void => {
        const data: unknown = event.data;
        if (
            typeof data !== "object" ||
            data === null ||
            !("type" in data) ||
            data.type !== "init-port" ||
            !("workerUrl" in data) ||
            typeof data.workerUrl !== "string" ||
            !data.workerUrl.startsWith("/api/apps/")
        )
            return;
        const port = event.ports[0];
        if (!port) return;
        self.removeEventListener("message", onMessage);
        const worker = new Worker(data.workerUrl, { type: "module" });
        worker.postMessage({ type: "port" }, [port]);
    };
    self.addEventListener("message", onMessage);
}

export const HOST_BOOTSTRAP_SOURCE = "(" + bootstrap.toString() + ")()";
