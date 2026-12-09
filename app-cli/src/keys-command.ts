import { writeFile } from "node:fs/promises";

import { EXIT_CODES } from "./exit-codes";
import { messageFor } from "./messages";
import type { CommandResult } from "./project-commands";
import { generateSigningKeyPair } from "./signing";

/**
 * Creates a signing key pair: the private key goes to a file only the owner can read and is never printed,
 * the public key is printed in the raw base64 form an administrator pastes into the App Store.
 */
export async function runKeysGenerate(out: string, deps: { log: (line: string) => void }): Promise<CommandResult> {
    const pair = generateSigningKeyPair();
    try {
        await writeFile(out, pair.privatePem, { mode: 0o600, flag: "wx" });
    } catch {
        return { code: EXIT_CODES.SIGN_KEY, message: messageFor("SIGN_KEY", `${out} exists or cannot be written`) };
    }
    deps.log(`Private key written to ${out}. Keep it secret and out of version control.`);
    deps.log(`Public key: ${pair.publicKeyBase64}`);
    deps.log(`Fingerprint: ${pair.fingerprint}`);
    return { code: EXIT_CODES.OK };
}
