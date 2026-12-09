import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

import { parseCommand } from "./args";
import { runDev, type DevDeps } from "./dev";
import { checkPort, waitForInstance, type Runner } from "./docker";
import { EXIT_CODES } from "./exit-codes";
import { formatLogLine, readLogs } from "./logs";
import { messageFor } from "./messages";
import { runBuild, runPackage } from "./project-commands";
import { runKeysGenerate } from "./keys-command";
import { loadProject } from "./project";
import { readStatus } from "./status";

const run: Runner = (command, args) =>
    new Promise((resolve) => {
        const child = spawn(command, [...args], { stdio: ["ignore", "pipe", "inherit"] });
        let stdout = "";
        child.stdout.on("data", (chunk: Buffer) => {
            stdout += chunk.toString();
        });
        child.on("error", () => resolve({ code: 127, stdout }));
        child.on("close", (code) => resolve({ code: code ?? 1, stdout }));
    });

const readText = (path: string): Promise<string | null> => readFile(path, "utf8").catch(() => null);

async function writeText(path: string, text: string): Promise<void> {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, text, { mode: 0o600 });
}

function fail(code: number, message: string): never {
    process.stderr.write(`${message}\n`);
    process.exit(code);
}

async function readApiKey(dir: string): Promise<string | null> {
    return process.env.COLLABASE_API_KEY || (await readText(join(dir, ".collabase", "api-key")))?.trim() || null;
}

async function appIdOf(dir: string): Promise<string | null> {
    const project = await loadProject(dir);
    return project.ok ? project.manifest.id : null;
}

const USAGE_TEXT = `collabase <command> [options]

Commands:
  dev [--port 3000] [--dir .]            Start the local instance, build on every change and upload
  stop [--dir .] [--volumes]             Stop the local instance (--volumes also deletes its data)
  build [--dir .]                        Build the app once
  package [--dir .] [--sign-key file]    Build and write the package zip into dist/
  status [--app id] [--url u] [--dir .]  Show the state of the installed app
  logs [--app id] [--limit 50] [--kind k] [--dir .]  Show the failures of the app
  keys generate [--out file]             Create a signing key for packages

  --help, -h      Show this text
  --version, -v   Show the version
`;

const command = parseCommand(process.argv.slice(2));
if (command.command === "help") {
    process.stdout.write(USAGE_TEXT);
    process.exit(EXIT_CODES.OK);
}
if (command.command === "version") {
    const manifest: unknown = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
    const version =
        typeof manifest === "object" && manifest !== null && "version" in manifest ? manifest.version : "unknown";
    process.stdout.write(`${String(version)}\n`);
    process.exit(EXIT_CODES.OK);
}
if (command.command === "stop") {
    const composePath = join(command.dir, ".collabase", "docker-compose.yml");
    if ((await readText(composePath)) === null)
        fail(EXIT_CODES.USAGE, "No dev instance found: run collabase dev first.");
    const down = await run("docker", ["compose", "-f", composePath, "down", ...(command.volumes ? ["--volumes"] : [])]);
    if (down.code !== 0) fail(EXIT_CODES.FAILURE, "docker compose could not stop the instance");
    process.stdout.write(
        command.volumes ? "Stopped; the data of the instance is deleted.\n" : "Stopped; the data is kept.\n",
    );
    process.exit(EXIT_CODES.OK);
}
if (command.command === "error") fail(EXIT_CODES.USAGE, `${messageFor("USAGE", command.message)}\n\n${USAGE_TEXT}`);

if (command.command === "dev") {
    const deps: DevDeps = {
        run,
        readText,
        writeText,
        portFree: checkPort,
        waitReady: (baseUrl) => waitForInstance(baseUrl),
        secret: () => randomBytes(32).toString("hex"),
        apiKey: process.env.COLLABASE_API_KEY,
        log: (line) => process.stdout.write(`${line}\n`),
    };
    const result = await runDev(command, deps);
    if (result.code !== EXIT_CODES.OK) fail(result.code, result.message ?? "");
    process.on("SIGINT", () => {
        void (result.stop?.() ?? Promise.resolve()).finally(() => process.exit(EXIT_CODES.OK));
    });
}

if (command.command === "build" || command.command === "package") {
    const deps = { log: (line: string) => process.stdout.write(`${line}\n`) };
    const result = await (command.command === "build"
        ? runBuild(command.dir, deps)
        : runPackage(command.dir, deps, command.signKey ?? process.env.COLLABASE_SIGN_KEY));
    if (result.code !== EXIT_CODES.OK) fail(result.code, result.message ?? "");
}

if (command.command === "keys") {
    const result = await runKeysGenerate(command.out, { log: (line) => process.stdout.write(`${line}\n`) });
    if (result.code !== EXIT_CODES.OK) fail(result.code, result.message ?? "");
}

if (command.command === "status" || command.command === "logs") {
    const apiKey = await readApiKey(command.dir);
    if (apiKey === null) fail(EXIT_CODES.API_KEY, messageFor("API_KEY"));
    const appId = command.appId ?? (await appIdOf(command.dir));
    if (appId === null)
        fail(EXIT_CODES.USAGE, messageFor("USAGE", "Pass --app <id> or run the command in an app folder."));
    if (command.command === "status") {
        const result = await readStatus({ baseUrl: command.baseUrl, apiKey, appId });
        if (!result.ok) fail(EXIT_CODES[result.failure], messageFor(result.failure, result.detail));
        process.stdout.write(`${JSON.stringify(result.status, null, 2)}\n`);
    } else {
        const { baseUrl, limit, kind } = command;
        const result = await readLogs({ baseUrl, apiKey, appId, limit, kind });
        if (!result.ok) fail(EXIT_CODES[result.failure], messageFor(result.failure, result.detail));
        for (const item of result.items) process.stdout.write(`${formatLogLine(item)}\n`);
        if (result.items.length === 0) process.stdout.write("No log entries.\n");
    }
}
