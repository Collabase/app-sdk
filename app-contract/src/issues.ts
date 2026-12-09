export type ManifestIssue = { path: string; message: string };

export function duplicates(values: readonly string[]): number[] {
    const seen = new Set<string>();
    const indexes: number[] = [];
    values.forEach((value, index) => {
        if (seen.has(value)) indexes.push(index);
        seen.add(value);
    });
    return indexes;
}
