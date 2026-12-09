import { join } from "node:path";

import { parseManifest, PLATFORM_VERSION, satisfiesPlatformRange } from "@getcollabase/app-contract";

import { loadAiMock } from "./ai-mock";
import { buildApp, type BuildResult } from "./build";
import { composeProjectName, renderCompose } from "./compose";
import { buildEnvFile } from "./dev-env";
import { checkDocker, type Runner } from "./docker";
import { EXIT_CODES, type FailureName } from "./exit-codes";
import { messageFor } from "./messages";
import { platformRangeOfPackage } from "./project-config";
import { packDevPackage } from "./pack";
import { uploadPackage } from "./upload";

export const DEV_IMAGE = "ghcr.io/collabase/collabase:latest";
const STATE_DIR = ".collabase";

export type DevDeps = {
    run: Runner;
    readText: (path: string) => Promise<string | null>;
    writeText: (path: string, text: string) => Promise<void>;
    portFree: (port: number) => Promise<boolean>;
    waitReady: (baseUrl: string) => Promise<boolean>;
    secret: () => string;
    apiKey: string | undefined;
    log: (line: string) => void;
    build?: typeof buildApp;
    pack?: typeof packDevPackage;
    upload?: typeof uploadPackage;
};

export type DevResult = { code: number; message?: string; stop?: () => Promise<void> };

function failure(name: FailureName, detail = ""): DevResult {
    return { code: EXIT_CODES[name], message: messageFor(name, detail) };
}

async function readApiKey(dir: string, deps: DevDeps): Promise<string | null> {
    if (deps.apiKey) return deps.apiKey;
    const stored = (await deps.readText(join(dir, STATE_DIR, "api-key")))?.trim();
    return stored || null;
}

async function readPlatformRange(dir: string, deps: DevDeps): Promise<string | null> {
    const text = await deps.readText(join(dir, "manifest.json"));
    if (text === null) return platformRangeOfPackage(await deps.readText(join(dir, "package.json")));
    const raw: unknown = (() => {
        try {
            return JSON.parse(text);
        } catch {
            return null;
        }
    })();
    const parsed = parseManifest(raw);
    return parsed.ok ? parsed.manifest.platform : null;
}

/** A busy port is no problem when the containers of this folder's own dev instance hold it. */
async function ownStackRuns(composePath: string, deps: DevDeps): Promise<boolean> {
    if ((await deps.readText(composePath)) === null) return false;
    const running = await deps.run("docker", ["compose", "-f", composePath, "ps", "--status", "running", "-q"]);
    return running.code === 0 && running.stdout.trim().length > 0;
}

/**
 * Starts the dev instance and keeps the app installed in it: every successful build is packed and
 * uploaded. The checks run in the order a developer fixes them: Docker, port, version, key.
 */
export async function runDev(options: { dir: string; port: number }, deps: DevDeps): Promise<DevResult> {
    const { dir, port } = options;
    // A dev instance runs without a key; a file in .collabase/license is still passed on for a self-hosted licence test.
    const licenseKey = (await deps.readText(join(dir, STATE_DIR, "license")))?.trim() ?? "";
    const docker = await checkDocker(deps.run);
    if (!docker.ok) return failure("DOCKER_MISSING", docker.missing);
    const envPath = join(dir, STATE_DIR, "dev.env");
    const composePath = join(dir, STATE_DIR, "docker-compose.yml");
    if (!(await deps.portFree(port)) && !(await ownStackRuns(composePath, deps))) {
        return failure("PORT_BUSY", String(port));
    }
    const range = await readPlatformRange(dir, deps);
    if (range === null) return failure("USAGE", "manifest.json is missing or invalid.");
    if (!satisfiesPlatformRange(range, PLATFORM_VERSION)) {
        return failure("VERSION_MISMATCH", `the app needs ${range}, the platform is ${PLATFORM_VERSION}`);
    }

    const aiMock = await loadAiMock(dir, deps.readText);
    if (aiMock?.ok === false) return failure("USAGE", aiMock.detail);
    if (aiMock) deps.log("AI answers come from .collabase/ai-mock.json; no input leaves this machine.");

    await deps.writeText(envPath, buildEnvFile(await deps.readText(envPath), licenseKey, deps.secret));
    await deps.writeText(
        composePath,
        renderCompose({ port, image: DEV_IMAGE, licensePath: envPath, projectName: composeProjectName(dir) }),
    );
    const up = await deps.run("docker", [
        "compose",
        "-f",
        composePath,
        "--env-file",
        envPath,
        "up",
        "-d",
        "--pull",
        "always",
    ]);
    if (up.code !== 0) return failure("FAILURE", "docker compose could not start the instance");

    const baseUrl = `http://localhost:${port}`;
    deps.log(`Waiting for the instance at ${baseUrl}`);
    if (!(await deps.waitReady(baseUrl))) return failure("FAILURE", "the instance did not become ready");
    const apiKey = await readApiKey(dir, deps);
    if (apiKey === null) return failure("API_KEY");

    const upload = deps.upload ?? uploadPackage;
    const pack = deps.pack ?? packDevPackage;
    const onBuilt = (result: BuildResult): void => {
        if (!result.ok) return deps.log(`Build failed: ${result.errors.join("; ")}`);
        void pack(dir)
            .then((zip) => upload({ baseUrl, apiKey, zip, install: "dev" }))
            .then((uploaded) =>
                deps.log(uploaded.ok ? "Uploaded and installed." : messageFor(uploaded.failure, uploaded.detail)),
            )
            .catch(() => deps.log("The upload failed."));
    };
    const { stop } = await (deps.build ?? buildApp)({ dir, watch: true, onBuilt });
    return { code: EXIT_CODES.OK, stop };
}
