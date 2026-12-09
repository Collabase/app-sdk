export type Finding = { message: string; file?: string; line?: number };

export function formatFinding(finding: Finding): string {
    const where = finding.file ? `${finding.file}${finding.line ? `:${finding.line}` : ""}: ` : "";
    return `${where}${finding.message}`;
}
