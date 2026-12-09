/** The only file types an app export may produce. Extension and MIME type come from here, never from the app's answer. */
export const EXPORT_FILE_TYPES = {
    csv: "text/csv",
    txt: "text/plain",
    json: "application/json",
    xml: "application/xml",
    ics: "text/calendar",
    pdf: "application/pdf",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;

export const EXPORT_EXTENSIONS = [
    "csv",
    "txt",
    "json",
    "xml",
    "ics",
    "pdf",
    "xlsx",
    "docx",
] as const satisfies readonly (keyof typeof EXPORT_FILE_TYPES)[];

export type ExportExtension = (typeof EXPORT_EXTENSIONS)[number];

export function exportMimeType(extension: ExportExtension): string {
    return EXPORT_FILE_TYPES[extension];
}

export function isExportPair(extension: ExportExtension, mimeType: string): boolean {
    return EXPORT_FILE_TYPES[extension] === mimeType;
}
