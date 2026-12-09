const RANGE_PATTERN = /^(\^|~|>=)?(\d+)(?:\.(\d+))?(?:\.(\d+))?$/;

type Version = [number, number, number];

function parts(match: RegExpExecArray): { operator: string; version: Version; given: number } {
    const given = match.slice(2, 5).filter((part) => part !== undefined).length;
    const version: Version = [Number(match[2]), Number(match[3] ?? 0), Number(match[4] ?? 0)];
    return { operator: match[1] ?? "", version, given };
}

function compare(left: Version, right: Version): number {
    for (const index of [0, 1, 2]) {
        const difference = (left[index] ?? 0) - (right[index] ?? 0);
        if (difference !== 0) return difference;
    }
    return 0;
}

function parseVersion(version: string): Version | null {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
    if (!match) return null;
    return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/** Whether `range` is one of the accepted forms: `X.Y.Z`, `^X.Y.Z`, `~X.Y.Z`, `>=X`, `>=X.Y`, `>=X.Y.Z`. */
export function isPlatformRange(range: string): boolean {
    const match = RANGE_PATTERN.exec(range);
    if (!match) return false;
    const { operator, given } = parts(match);
    if (operator === ">=") return true;
    return given === 3;
}

/** Checks a platform range of a manifest against a version; an unknown form never matches. */
export function satisfiesPlatformRange(range: string, version: string): boolean {
    const match = RANGE_PATTERN.exec(range);
    const current = parseVersion(version);
    if (!match || !current || !isPlatformRange(range)) return false;
    const { operator, version: base } = parts(match);
    if (operator === ">=") return compare(current, base) >= 0;
    if (operator === "^") return compare(current, base) >= 0 && current[0] === base[0];
    if (operator === "~") return compare(current, base) >= 0 && current[0] === base[0] && current[1] === base[1];
    return compare(current, base) === 0;
}
