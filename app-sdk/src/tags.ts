const TAG_PREFIX = "cb-";

/** `Stack` becomes `cb-stack`, `StatusPill` becomes `cb-status-pill`. */
export function tagFromName(name: string): string {
    return `${TAG_PREFIX}${name.replace(/(?<!^)([A-Z])/g, "-$1").toLowerCase()}`;
}
