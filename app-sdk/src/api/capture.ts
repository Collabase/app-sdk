// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `capture` area of `/api/v1`. */
export function createCaptureClient(call: ApiCall) {
    return {
        /** List the recordings of the meetings the key owner took part in, with a cursor */
        listRecordings: (query?: { meetingId?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/capture/recordings`, { query }),
        /** One page of the transcript of a meeting, both tracks mixed by time, with a cursor */
        listMeetingsTranscript: (meetingId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/transcript`, { query }),
    };
}
