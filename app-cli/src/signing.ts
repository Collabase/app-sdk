import {
    createHash,
    createPrivateKey,
    createPublicKey,
    generateKeyPairSync,
    sign,
    verify,
    type KeyObject,
} from "node:crypto";

import { z } from "zod";

export const SIGNATURE_FILE = "signature.json";
export const SIGNATURE_ALGORITHM = "ed25519";

const SPKI_PREFIX_HEX = "302a300506032b6570032100";
const SPKI_PREFIX_LENGTH = SPKI_PREFIX_HEX.length / 2;
const PUBLIC_KEY_BYTES = 32;
const SIGNATURE_BYTES = 64;

export type SigningKey = { privateKey: KeyObject; publicKeyBase64: string; fingerprint: string };

export type SigningKeyResult = { ok: true; key: SigningKey } | { ok: false; reason: "UNREADABLE" | "NOT_ED25519" };

export type GeneratedKeyPair = { privatePem: string; publicKeyBase64: string; fingerprint: string };

function describePublic(publicKey: KeyObject): { publicKeyBase64: string; fingerprint: string } {
    const der = publicKey.export({ format: "der", type: "spki" });
    const raw = der.subarray(SPKI_PREFIX_LENGTH);
    return { publicKeyBase64: raw.toString("base64"), fingerprint: createHash("sha256").update(raw).digest("hex") };
}

/** Creates an Ed25519 key pair. The private half is a PKCS8 PEM the caller must store and never print. */
export function generateSigningKeyPair(): GeneratedKeyPair {
    const { privateKey, publicKey } = generateKeyPairSync("ed25519");
    const privatePem = privateKey.export({ format: "pem", type: "pkcs8" }).toString();
    return { privatePem, ...describePublic(publicKey) };
}

/** Reads a PKCS8 PEM private key; anything that is not an Ed25519 key is refused without echoing the text. */
export function readSigningKey(pem: string): SigningKeyResult {
    try {
        const privateKey = createPrivateKey({ key: pem, format: "pem" });
        if (privateKey.asymmetricKeyType !== SIGNATURE_ALGORITHM) return { ok: false, reason: "NOT_ED25519" };
        return { ok: true, key: { privateKey, ...describePublic(createPublicKey(privateKey)) } };
    } catch {
        return { ok: false, reason: "UNREADABLE" };
    }
}

/** Builds `signature.json`: an Ed25519 signature over the exact bytes of `checksums.json`. */
export function buildSignatureFile(checksums: Uint8Array, key: SigningKey): Uint8Array {
    const signature = sign(null, checksums, key.privateKey).toString("base64");
    const body = { algorithm: SIGNATURE_ALGORITHM, keyFingerprint: key.fingerprint, signature };
    return new TextEncoder().encode(JSON.stringify(body, null, 2));
}

const signatureFileSchema = z.strictObject({
    algorithm: z.literal(SIGNATURE_ALGORITHM),
    keyFingerprint: z.string(),
    signature: z.string(),
});

/** Checks a signature file against the checksums and a raw base64 public key. */
export function verifySignatureFile(
    checksums: Uint8Array,
    signatureFile: Uint8Array,
    publicKeyBase64: string,
): boolean {
    try {
        const parsed = signatureFileSchema.parse(JSON.parse(new TextDecoder().decode(signatureFile)));
        const raw = Buffer.from(publicKeyBase64, "base64");
        const fingerprint = createHash("sha256").update(raw).digest("hex");
        const signature = Buffer.from(parsed.signature, "base64");
        if (parsed.keyFingerprint !== fingerprint) return false;
        if (raw.byteLength !== PUBLIC_KEY_BYTES || signature.byteLength !== SIGNATURE_BYTES) return false;
        const spki = Buffer.concat([Buffer.from(SPKI_PREFIX_HEX, "hex"), raw]);
        return verify(null, checksums, createPublicKey({ key: spki, format: "der", type: "spki" }), signature);
    } catch {
        return false;
    }
}
