import type { FailureName } from "./exit-codes";

/** Every message the CLI prints for a failure; the detail is a short fact such as a port or a file name. */
export const MESSAGES: Record<FailureName, (detail: string) => string> = {
    FAILURE: (detail) => `The command failed: ${detail}`,
    USAGE: (detail) =>
        `${detail}\nUsage: collabase dev [--port <n>] [--dir <folder>] | collabase build | package [--dir <folder>] | collabase status | package [--sign-key <file>] | keys generate [--out <file>] | logs [--url <url>] [--app <id>] [--dir <folder>] (logs: [--limit <n>] [--kind <kind>])`,
    DOCKER_MISSING: (detail) =>
        `${detail} is not available. Install Docker Desktop or Docker Engine with the compose plugin and start it, then run the command again.`,
    PORT_BUSY: (detail) =>
        `Port ${detail} is already in use. Stop the process that uses it or pick another port with --port <n>.`,
    VERSION_MISMATCH: (detail) =>
        `The platform version does not fit: ${detail}. Pull the latest image with "docker compose pull" or adjust the platform range in manifest.json.`,
    API_KEY: () =>
        "The API key is missing or was rejected. Create a key with the scope apps:admin in the instance and set COLLABASE_API_KEY or write it to .collabase/api-key.",
    INVALID_NAME: (detail) =>
        `"${detail}" is not a valid project name. Use 3 to 40 lowercase letters, digits and single hyphens, starting with a letter, for example my-app.`,
    FOLDER_EXISTS: (detail) =>
        `The folder ${detail} already exists and is not empty. Pick another name or remove the folder.`,
    SIGN_KEY: (detail) =>
        `The signing key cannot be used: ${detail}. Pass an Ed25519 private key as a PKCS8 PEM file with --sign-key <file> or COLLABASE_SIGN_KEY, or create one with "collabase keys generate".`,
};

export function messageFor(name: FailureName, detail = ""): string {
    return MESSAGES[name](detail);
}
