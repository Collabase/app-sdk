export const EXIT_CODES = {
    OK: 0,
    FAILURE: 1,
    USAGE: 2,
    DOCKER_MISSING: 3,
    PORT_BUSY: 4,
    VERSION_MISMATCH: 5,
    API_KEY: 6,
    INVALID_NAME: 7,
    FOLDER_EXISTS: 8,
    SIGN_KEY: 9,
} as const;

export type ExitName = keyof typeof EXIT_CODES;
export type FailureName = Exclude<ExitName, "OK">;
