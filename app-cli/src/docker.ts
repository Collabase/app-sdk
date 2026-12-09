import { createServer } from "node:net";

export type RunResult = { code: number; stdout: string };
export type Runner = (command: string, args: readonly string[]) => Promise<RunResult>;
export type DockerStatus = { ok: true } | { ok: false; missing: "docker" | "docker compose" };

export async function checkDocker(run: Runner): Promise<DockerStatus> {
    const engine = await run("docker", ["version", "--format", "{{.Server.Version}}"]).catch(() => ({
        code: 1,
        stdout: "",
    }));
    if (engine.code !== 0) return { ok: false, missing: "docker" };
    const compose = await run("docker", ["compose", "version"]).catch(() => ({ code: 1, stdout: "" }));
    return compose.code === 0 ? { ok: true } : { ok: false, missing: "docker compose" };
}

/** True when nothing listens on the port. */
export function checkPort(port: number): Promise<boolean> {
    return new Promise((resolve) => {
        const server = createServer();
        server.once("error", () => resolve(false));
        server.once("listening", () => server.close(() => resolve(true)));
        server.listen(port);
    });
}

export type WaitOptions = { fetchImpl?: typeof fetch; attempts?: number; delayMs?: number };

/** Polls the readiness route until the instance answers; false when it never does. */
export async function waitForInstance(baseUrl: string, options: WaitOptions = {}): Promise<boolean> {
    const { fetchImpl = fetch, attempts = 60, delayMs = 2000 } = options;
    for (let attempt = 0; attempt < attempts; attempt += 1) {
        const response = await fetchImpl(`${baseUrl}/api/health/ready`, { signal: AbortSignal.timeout(5000) }).catch(
            () => null,
        );
        if (response?.ok) return true;
        await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
    return false;
}
