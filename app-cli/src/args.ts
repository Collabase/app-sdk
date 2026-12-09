import { resolve } from "node:path";
import { parseArgs } from "node:util";

export const DEFAULT_PORT = 3000;

export const DEFAULT_LOG_LIMIT = 50;

export const DEFAULT_KEY_FILE = "collabase-signing-key.pem";

export type ParsedCommand =
    | { command: "dev"; port: number; dir: string }
    | { command: "stop"; dir: string; volumes: boolean }
    | { command: "help" }
    | { command: "version" }
    | { command: "status"; baseUrl: string; appId?: string; dir: string }
    | { command: "build"; dir: string }
    | { command: "package"; dir: string; signKey?: string }
    | { command: "keys"; out: string }
    | { command: "logs"; baseUrl: string; appId?: string; dir: string; limit: number; kind?: string };

export type CommandError = { command: "error"; message: string };

function toPort(value: string): number | null {
    const port = Number(value);
    return Number.isInteger(port) && port > 0 && port < 65536 ? port : null;
}

/** Reads the arguments after the node and script names; an unknown command or flag is a `CommandError`. */
export function parseCommand(argv: readonly string[]): ParsedCommand | CommandError {
    const [command, ...rest] = argv;
    if (command === "--version" || command === "-v" || command === "version") return { command: "version" };
    if (command === "--help" || command === "-h" || command === "help") return { command: "help" };
    const names = ["dev", "stop", "status", "build", "package", "logs", "keys"];
    if (command === undefined || !names.includes(command))
        return { command: "error", message: "Unknown or missing command." };
    if (command === "keys" && rest[0] !== "generate")
        return { command: "error", message: "Unknown keys command: use keys generate." };
    try {
        const { values } = parseArgs({
            args: command === "keys" ? rest.slice(1) : [...rest],
            options: {
                port: { type: "string", default: String(DEFAULT_PORT) },
                dir: { type: "string", default: "." },
                url: { type: "string" },
                app: { type: "string" },
                limit: { type: "string", default: String(DEFAULT_LOG_LIMIT) },
                kind: { type: "string" },
                "sign-key": { type: "string" },
                out: { type: "string", default: DEFAULT_KEY_FILE },
                volumes: { type: "boolean", default: false },
            },
            strict: true,
        });
        const port = toPort(values.port);
        if (port === null) return { command: "error", message: `Invalid port: ${values.port}.` };
        const baseUrl = values.url ?? `http://localhost:${port}`;
        const dir = resolve(values.dir);
        if (command === "dev") return { command, port, dir };
        if (command === "stop") return { command, dir, volumes: values.volumes };
        if (command === "keys") return { command, out: values.out };
        if (command === "build") return { command, dir };
        if (command === "package") return { command, dir, signKey: values["sign-key"] };
        if (command === "status") return { command, baseUrl, appId: values.app, dir };
        const limit = Number(values.limit);
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            return { command: "error", message: `Invalid limit: ${values.limit}.` };
        }
        return { command: "logs", baseUrl, appId: values.app, dir, limit, kind: values.kind };
    } catch (error) {
        return { command: "error", message: error instanceof Error ? error.message : "Invalid arguments." };
    }
}
