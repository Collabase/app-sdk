const GENERATED_KEYS = [
    "POSTGRES_PASSWORD",
    "NEXTAUTH_SECRET",
    "ENCRYPTION_KEY",
    "MAIL_ENCRYPTION_KEY",
    "SANDBOX_SHARED_SECRET",
    "ENGINE_TOKEN_SECRET",
    "COLLABASE_ADMIN_PASSWORD",
] as const;

export const LICENSE_KEY_NAME = "COLLABASE_LICENSE_KEY";

function parseEnv(text: string | null): Map<string, string> {
    const values = new Map<string, string>();
    for (const line of (text ?? "").split("\n")) {
        const separator = line.indexOf("=");
        if (separator > 0) values.set(line.slice(0, separator), line.slice(separator + 1));
    }
    return values;
}

/**
 * Text of the dev env file: secrets that exist stay (the database volume depends on them), missing
 * ones are generated, and the license key is always the current one.
 */
export function buildEnvFile(existing: string | null, licenseKey: string, secret: () => string): string {
    const values = parseEnv(existing);
    for (const key of GENERATED_KEYS) if (!values.has(key)) values.set(key, secret());
    values.set(LICENSE_KEY_NAME, licenseKey);
    return `${[...values].map(([key, value]) => `${key}=${value}`).join("\n")}\n`;
}
