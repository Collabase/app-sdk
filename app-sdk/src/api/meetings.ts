// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `meetings` area of `/api/v1`. */
export function createMeetingsClient(call: ApiCall) {
    return {
        /** The caller's meetings, one page per call */
        list: (query?: { view?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings`, { query }),
        /** Create a draft with the caller as organizer */
        create: (body: { title: string; spaceId?: string | null; projectId?: string | null; date: string; time: string; durationMinutes: number; location?: string | null; videoUrl?: string | null; visibility?: "STANDARD" | "PRIVATE"; participantsMayEdit?: boolean; bufferPercent?: number; submissionsToAgenda?: boolean; submissionLeadHours?: number | null }) =>
            call<unknown>("POST", `/api/v1/meetings`, { body }),
        /** Get a meeting */
        get: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}`),
        /** Update a meeting */
        update: (meetingId: string, body: { title?: string; spaceId?: string | null; projectId?: string | null; date?: string; time?: string; durationMinutes?: number; location?: string | null; videoUrl?: string | null; visibility?: "STANDARD" | "PRIVATE"; participantsMayEdit?: boolean; bufferPercent?: number; submissionsToAgenda?: boolean; submissionLeadHours?: number | null }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}`, { body }),
        /** Delete a draft or a cancelled one-off meeting */
        remove: (meetingId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}`),
        /** Sections and items in order */
        listAgenda: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda`),
        /** Add an agenda item */
        postAgendaItems: (meetingId: string, body: { title: string; sectionId?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items`, { body }),
        /** Update an item against baseUpdatedAt */
        updateAgendaItems: (meetingId: string, itemId: string, body: { title?: string; description?: string | null; ownerId?: string | null; estimateMinutes?: number | null; notes?: { version: 1; content: Array<{ [key: string]: unknown }> } | null; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}`, { body }),
        /** Delete an item */
        removeAgendaItems: (meetingId: string, itemId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}`),
        /** Copy or move the item to the next occurrence or another meeting */
        postAgendaItemsCarry: (meetingId: string, itemId: string, body: { target: { kind: "next" } | { kind: "meeting"; meetingId: string }; mode: "copy" | "move" }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/carry`, { body }),
        /** Duplicate the item */
        postAgendaItemsDuplicate: (meetingId: string, itemId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/duplicate`),
        /** Link a work item or a page to the item */
        postAgendaItemsLinks: (meetingId: string, itemId: string, body: { kind: "task"; taskId: string } | { kind: "page"; pageId: string }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/links`, { body }),
        /** Move the item within the agenda or into another section */
        postAgendaItemsMove: (meetingId: string, itemId: string, body: { sectionId: string | null; afterItemId: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/move`, { body }),
        /** Record an outcome on an item */
        postAgendaItemsOutcomes: (meetingId: string, itemId: string, body: { type?: "TASK"; text: string; responsibleId?: string | null; dueDate?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/outcomes`, { body }),
        /** Start a page from the item and link it */
        postAgendaItemsPage: (meetingId: string, itemId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/page`),
        /** Park the item in the meeting backlog */
        postAgendaItemsPark: (meetingId: string, itemId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/${encodeURIComponent(itemId)}/park`),
        /** Add an item titled after a work item or page */
        postAgendaItemsFromTarget: (meetingId: string, body: { sectionId?: string | null; target: { kind: "task"; taskId: string } | { kind: "page"; pageId: string } }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/items/from-target`, { body }),
        /** Add a section */
        postAgendaSections: (meetingId: string, body: { title: string }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/sections`, { body }),
        /** Update a section against baseUpdatedAt */
        updateAgendaSections: (meetingId: string, sectionId: string, body: { title: string; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/sections/${encodeURIComponent(sectionId)}`, { body }),
        /** Delete a section */
        removeAgendaSections: (meetingId: string, sectionId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/sections/${encodeURIComponent(sectionId)}`),
        /** Duplicate the section with its items */
        postAgendaSectionsDuplicate: (meetingId: string, sectionId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/sections/${encodeURIComponent(sectionId)}/duplicate`),
        /** Place the section after another or first */
        postAgendaSectionsMove: (meetingId: string, sectionId: string, body: { afterSectionId: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/sections/${encodeURIComponent(sectionId)}/move`, { body }),
        /** Take one proposed agenda item into the agenda */
        postAgendaSuggestionsAccept: (meetingId: string, body: { kind: "carry"; sourceMeetingId: string; itemId: string } | { kind: "backlog"; itemId: string } | { kind: "task"; taskId: string }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/agenda/suggestions/accept`, { body }),
        /** Mark a participant present or absent */
        postAttendance: (meetingId: string, body: { participantId: string; attendance: "UNKNOWN" | "PRESENT" | "PARTIAL" | "ABSENT" }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/attendance`, { body }),
        /** Pull a parked item into the agenda */
        postBacklogPull: (meetingId: string, itemId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/backlog/${encodeURIComponent(itemId)}/pull`),
        /** Cancel the meeting; calendars receive a cancellation */
        postCancel: (meetingId: string, body: { reason?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/cancel`, { body }),
        /** Close a running meeting; a series may hand open items on */
        postClose: (meetingId: string, body: { carryItemIds?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/close`, { body }),
        /** List the decisions of the meeting */
        listDecisions: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/decisions`),
        /** Record a decision */
        postDecisions: (meetingId: string, body: { title: string; description?: string | null; rationale?: string | null; agendaItemId?: string | null; personIds?: Array<string>; pollId?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/decisions`, { body }),
        /** Update a decision against baseUpdatedAt */
        updateDecisions: (meetingId: string, decisionId: string, body: { title?: string; description?: string | null; rationale?: string | null; personIds?: Array<string>; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/decisions/${encodeURIComponent(decisionId)}`, { body }),
        /** Revoke a decision */
        postDecisionsRevoke: (meetingId: string, decisionId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/decisions/${encodeURIComponent(decisionId)}/revoke`),
        /** Replace a valid decision with a new one */
        postDecisionsSupersede: (meetingId: string, decisionId: string, body: { title: string; description?: string | null; rationale?: string | null; agendaItemId?: string | null; personIds?: Array<string>; pollId?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/decisions/${encodeURIComponent(decisionId)}/supersede`, { body }),
        /** Close a running meeting, optionally handing open items on */
        postEnd: (meetingId: string, body: { carryItemIds?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/end`, { body }),
        /** Remove the link of a work item or page from an agenda item */
        removeLinks: (meetingId: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}/links/${encodeURIComponent(linkId)}`),
        /** Work items or pages of one space that can be linked to an agenda item */
        listLinksSearch: (meetingId: string, query?: { kind?: QueryValue; spaceId?: QueryValue; q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/links/search`, { query }),
        /** Write the meeting note now */
        postNote: (meetingId: string, body: { spaceId?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/note`, { body }),
        /** Publish the draft note */
        postNotePublish: (meetingId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/note/publish`),
        /** List the outcomes of the meeting */
        listOutcomes: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/outcomes`),
        /** Update an outcome against baseUpdatedAt */
        updateOutcomes: (meetingId: string, outcomeId: string, body: { text?: string; responsibleId?: string | null; dueDate?: string | null; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/outcomes/${encodeURIComponent(outcomeId)}`, { body }),
        /** Delete an outcome */
        removeOutcomes: (meetingId: string, outcomeId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}/outcomes/${encodeURIComponent(outcomeId)}`),
        /** Create a work item from an outcome, or link one with taskId */
        postOutcomesTask: (meetingId: string, outcomeId: string, body: { taskId: string } | { projectId: string; assigneeId?: string | null; dueDate?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/outcomes/${encodeURIComponent(outcomeId)}/task`, { body }),
        /** List the participants */
        listParticipants: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/participants`),
        /** Add a person with an account or an external guest */
        postParticipants: (meetingId: string, body: { userId: string; role?: "CO_ORGANIZER" | "PARTICIPANT" | "OPTIONAL" } | { email: string; role?: "PARTICIPANT" | "OPTIONAL" }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/participants`, { body }),
        /** Update a participant */
        updateParticipants: (meetingId: string, participantId: string, body: { role?: "CO_ORGANIZER" | "PARTICIPANT" | "OPTIONAL"; rsvp?: "NEEDS_ACTION" | "ACCEPTED" | "TENTATIVE" | "DECLINED" }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/participants/${encodeURIComponent(participantId)}`, { body }),
        /** Remove a participant */
        removeParticipants: (meetingId: string, participantId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}/participants/${encodeURIComponent(participantId)}`),
        /** Announce a draft: it becomes planned and invitations go out */
        postPlan: (meetingId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/plan`),
        /** List the polls */
        listPolls: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls`),
        /** Prepare a poll as a draft */
        postPolls: (meetingId: string, body: { question: string; type: "YES_NO_ABSTAIN" | "SINGLE_CHOICE" | "MULTIPLE_CHOICE" | "SCALE"; choices?: Array<string> | null; scale?: { min: number; max: number; minLabel?: string | null; maxLabel?: string | null } | null; agendaItemId?: string | null; isAnonymous?: boolean; audience?: "INVITED" | "PRESENT"; closesAt?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls`, { body }),
        /** Change a draft poll against baseUpdatedAt */
        updatePolls: (meetingId: string, pollId: string, body: { question?: string; type?: "YES_NO_ABSTAIN" | "SINGLE_CHOICE" | "MULTIPLE_CHOICE" | "SCALE"; choices?: Array<string> | null; scale?: { min: number; max: number; minLabel?: string | null; maxLabel?: string | null } | null; agendaItemId?: string | null; isAnonymous?: boolean; audience?: "INVITED" | "PRESENT"; closesAt?: string | null; baseUpdatedAt: string }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls/${encodeURIComponent(pollId)}`, { body }),
        /** Delete a poll */
        removePolls: (meetingId: string, pollId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls/${encodeURIComponent(pollId)}`),
        /** Close a poll */
        postPollsClose: (meetingId: string, pollId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls/${encodeURIComponent(pollId)}/close`),
        /** Open a poll for votes */
        postPollsOpen: (meetingId: string, pollId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls/${encodeURIComponent(pollId)}/open`),
        /** Cast or replace the caller's vote */
        putPollsVote: (meetingId: string, pollId: string, body: { choiceIds: Array<string> } | { value: number }) =>
            call<unknown>("PUT", `/api/v1/meetings/${encodeURIComponent(meetingId)}/polls/${encodeURIComponent(pollId)}/vote`, { body }),
        /** Reopen a closed meeting */
        postReopen: (meetingId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/reopen`),
        /** The caller's answer to the invitation */
        postRsvp: (meetingId: string, body: { rsvp: "ACCEPTED" | "TENTATIVE" | "DECLINED" }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/rsvp`, { body }),
        /** Turn the meeting into the first occurrence of a series */
        postSeries: (meetingId: string, body: { rrule: string }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/series`, { body }),
        /** Change the rule of the series from a date on; dryRun only reports what would be cancelled */
        updateSeries: (meetingId: string, body: { rrule: string; startDate: string; dryRun: boolean }) =>
            call<unknown>("PATCH", `/api/v1/meetings/${encodeURIComponent(meetingId)}/series`, { body }),
        /** Save this occurrence as series template, or take in or set aside a newer one */
        postSeriesTemplate: (meetingId: string, body: { action: "save" | "apply" | "dismiss" }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/series-template`, { body }),
        /** Start the meeting */
        postStart: (meetingId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/start`),
        /** Agenda, participants and presence in one poll; If-None-Match with the last ETag answers 304 */
        listState: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/state`),
        /** Accept a suggestion */
        postSuggestionsAccept: (meetingId: string, suggestionId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/suggestions/${encodeURIComponent(suggestionId)}/accept`),
        /** Set a suggestion aside */
        postSuggestionsDismiss: (meetingId: string, suggestionId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/suggestions/${encodeURIComponent(suggestionId)}/dismiss`),
        /** What the meeting produced: decisions, outcomes and open points */
        listSummary: (meetingId: string) =>
            call<unknown>("GET", `/api/v1/meetings/${encodeURIComponent(meetingId)}/summary`),
        /** Add a template's agenda and invitees */
        postTemplatesApply: (meetingId: string, body: { templateId: string }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/templates/apply`, { body }),
        /** Book a proposed time */
        postTimeProposalsBook: (meetingId: string, proposalId: string, body: { minutes: number; taskId: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/time-proposals/${encodeURIComponent(proposalId)}/book`, { body }),
        /** Set a proposed time aside */
        postTimeProposalsDismiss: (meetingId: string, proposalId: string) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/time-proposals/${encodeURIComponent(proposalId)}/dismiss`),
        /** Start, pause or step the topic timer */
        postTimer: (meetingId: string, body: { command: "start"; itemId: string } | { command: "pause" } | { command: "next" } | { command: "previous" }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/timer`, { body }),
        /** Submit a topic */
        postTopics: (meetingId: string, body: { title: string; description?: string | null }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/topics`, { body }),
        /** Accept or reject a submitted topic */
        postTopicsReview: (meetingId: string, itemId: string, body: { decision: "accept" } | { decision: "park" } | { decision: "reject"; reason: string }) =>
            call<unknown>("POST", `/api/v1/meetings/${encodeURIComponent(meetingId)}/topics/${encodeURIComponent(itemId)}/review`, { body }),
        /** The decision register across every readable meeting, newest first */
        listDecisions69: (query?: { q?: QueryValue; spaceId?: QueryValue; projectId?: QueryValue; seriesId?: QueryValue; personId?: QueryValue; status?: QueryValue; from?: QueryValue; to?: QueryValue; page?: QueryValue; pageSize?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/decisions`, { query }),
        /** The meeting whose note a page is; 404 when it is none or hidden */
        listNotesByPage: (query?: { pageId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/notes/by-page`, { query }),
        /** The meetings in which a work item or a page was linked to an agenda item */
        listReferences: (query?: { taskId?: QueryValue; pageId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/references`, { query }),
        /** A series with one page of its occurrences */
        getSeries: (seriesId: string, query?: { page?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/series/${encodeURIComponent(seriesId)}`, { query }),
        /** The spaces, or with spaceId the projects, a meeting, work item or note may be placed in */
        listTargets: (query?: { spaceId?: QueryValue; search?: QueryValue; purpose?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/targets`, { query }),
        /** The templates offered for a meeting: own, of the space and system-wide */
        listTemplates: (query?: { meetingId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/meetings/templates`, { query }),
        /** Save a meeting's agenda and invitees as a personal template */
        postTemplates: (body: { meetingId: string; name: string }) =>
            call<unknown>("POST", `/api/v1/meetings/templates`, { body }),
        /** Delete one of the caller's templates */
        removeTemplates: (templateId: string) =>
            call<unknown>("DELETE", `/api/v1/meetings/templates/${encodeURIComponent(templateId)}`),
    };
}
