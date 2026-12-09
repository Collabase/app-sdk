// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `roadmaps` area of `/api/v1`. */
export function createRoadmapsClient(call: ApiCall) {
    return {
        /** List the roadmaps the key's owner may open, newest change first */
        list: (query?: { page?: QueryValue; pageSize?: QueryValue; deleted?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/roadmaps`, { query }),
        /** Create a roadmap */
        create: (body: { name: string; description?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps`, { body }),
        /** Get a roadmap with lanes, initiatives, relations, phases, milestones and links; a link of a kind the key cannot read shows only its kind and id */
        get: (roadmapId: string, query?: { scenarioId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}`, { query }),
        /** Rename a roadmap or change its description */
        update: (roadmapId: string, body: { name?: string; description?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}`, { body }),
        /** List the initiatives of a roadmap */
        listInitiatives: (roadmapId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives`),
        /** Add an initiative */
        postInitiatives: (roadmapId: string, body: { name: string; laneId?: string; statusId?: string; ownerId?: string; startDate: string; endDate: string; color?: string; description?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives`, { body }),
        /** Change an initiative */
        updateInitiatives: (roadmapId: string, initiativeId: string, body: { name?: string; description?: string | null; startDate?: string; endDate?: string; laneId?: string; statusId?: string; ownerId?: string | null; color?: string | null; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}`, { body }),
        /** Remove an initiative */
        removeInitiatives: (roadmapId: string, initiativeId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}`),
        /** List what happened to an initiative, newest first */
        listInitiativesActivity: (roadmapId: string, initiativeId: string, query?: { cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/activity`, { query }),
        /** List the comment threads of an initiative, newest first */
        listInitiativesComments: (roadmapId: string, initiativeId: string, query?: { cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/comments`, { query }),
        /** Write a comment or a reply */
        postInitiativesComments: (roadmapId: string, initiativeId: string, body: { body: string | number | boolean | Array<unknown> | { [key: string]: unknown }; parentId?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/comments`, { body }),
        /** Edit an own comment */
        updateInitiativesComments: (roadmapId: string, initiativeId: string, commentId: string, body: { body: string | number | boolean | Array<unknown> | { [key: string]: unknown } }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/comments/${encodeURIComponent(commentId)}`, { body }),
        /** Remove a comment */
        removeInitiativesComments: (roadmapId: string, initiativeId: string, commentId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/comments/${encodeURIComponent(commentId)}`),
        /** Create a project from an initiative; also needs projects:write, and docs:read to carry linked pages over */
        postInitiativesConvert: (roadmapId: string, initiativeId: string, body: { spaceId: string; name: string; key: string; slug: string; templateId?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/convert`, { body }),
        /** Link an object; also needs the read scope of its kind */
        postInitiativesLinks: (roadmapId: string, initiativeId: string, body: { targetKind: "PROJECT" | "TASK" | "PORTFOLIO" | "PAGE"; targetId: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/links`, { body }),
        /** Remove a link */
        removeInitiativesLinks: (roadmapId: string, initiativeId: string, linkId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/initiatives/${encodeURIComponent(initiativeId)}/links/${encodeURIComponent(linkId)}`),
        /** Add a lane */
        postLanes: (roadmapId: string, body: { name: string; color?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/lanes`, { body }),
        /** Change a lane */
        updateLanes: (roadmapId: string, laneId: string, body: { name?: string; color?: string; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/lanes/${encodeURIComponent(laneId)}`, { body }),
        /** Remove a lane and hand its initiatives to another */
        removeLanes: (roadmapId: string, laneId: string, body: { targetLaneId: string }) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/lanes/${encodeURIComponent(laneId)}`, { body }),
        /** List the people who may be mentioned in a comment; needs users:read, which an app never holds */
        listMentionCandidates: (roadmapId: string, query?: { q?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/mention-candidates`, { query }),
        /** List the milestones of a roadmap */
        listMilestones: (roadmapId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/milestones`),
        /** Add a milestone */
        postMilestones: (roadmapId: string, body: { name: string; date: string; color?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/milestones`, { body }),
        /** Change a milestone */
        updateMilestones: (roadmapId: string, milestoneId: string, body: { name?: string; date?: string; color?: string }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/milestones/${encodeURIComponent(milestoneId)}`, { body }),
        /** Remove a milestone */
        removeMilestones: (roadmapId: string, milestoneId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/milestones/${encodeURIComponent(milestoneId)}`),
        /** Add a phase */
        postPhases: (roadmapId: string, body: { name: string; startDate: string; endDate: string; color?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/phases`, { body }),
        /** Change a phase */
        updatePhases: (roadmapId: string, phaseId: string, body: { name?: string; startDate?: string; endDate?: string; color?: string; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/phases/${encodeURIComponent(phaseId)}`, { body }),
        /** Remove a phase */
        removePhases: (roadmapId: string, phaseId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/phases/${encodeURIComponent(phaseId)}`),
        /** Draw a relation between two initiatives */
        postRelations: (roadmapId: string, body: { sourceId: string; targetId: string; typeId: string; label?: string | null }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/relations`, { body }),
        /** Change the type or the label of a relation */
        updateRelations: (roadmapId: string, relationId: string, body: { typeId?: string; label?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/relations/${encodeURIComponent(relationId)}`, { body }),
        /** Remove a relation */
        removeRelations: (roadmapId: string, relationId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/relations/${encodeURIComponent(relationId)}`),
        /** List the scenarios of a roadmap */
        listScenarios: (roadmapId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios`),
        /** Start a scenario */
        postScenarios: (roadmapId: string, body: { name: string; description?: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios`, { body }),
        /** Get a scenario with its overrides */
        getScenarios: (roadmapId: string, scenarioId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios/${encodeURIComponent(scenarioId)}`),
        /** Rename or discard a scenario */
        updateScenarios: (roadmapId: string, scenarioId: string, body: { name?: string; description?: string | null; status?: "DISCARDED" }) =>
            call<unknown>("PATCH", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios/${encodeURIComponent(scenarioId)}`, { body }),
        /** Write chosen overrides into the roadmap */
        postScenariosAdopt: (roadmapId: string, scenarioId: string, body: { changeIds: Array<string>; acceptBaseChanged?: boolean }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios/${encodeURIComponent(scenarioId)}/adopt`, { body }),
        /** Record overrides in an open scenario */
        putScenariosChanges: (roadmapId: string, scenarioId: string, body: { changes: Array<{ initiativeId: string; field: "START" | "END" | "LANE" | "STATUS"; value: string }> }) =>
            call<unknown>("PUT", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios/${encodeURIComponent(scenarioId)}/changes`, { body }),
        /** Check every override of a scenario against the live plan */
        listScenariosReview: (roadmapId: string, scenarioId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/scenarios/${encodeURIComponent(scenarioId)}/review`),
        /** Replace the relation types of a roadmap */
        putSettingsRelationTypes: (roadmapId: string, body: { types: Array<{ id?: string; name: string; color: "blue" | "violet" | "rose" | "amber" | "emerald" | "cyan" | "orange" | "pink" | "indigo" | "teal" | "zinc"; lineStyle: "SOLID" | "DASHED" | "DOTTED"; arrow: "ONE_WAY" | "TWO_WAY"; icon?: "warning" | "link" | "flag" | "lock" | "clock" | "star" | "bell" | "shield" | null }>; replacements: { [key: string]: string } }) =>
            call<unknown>("PUT", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/settings/relation-types`, { body }),
        /** Replace the status list of a roadmap */
        putSettingsStatuses: (roadmapId: string, body: { statuses: Array<{ id?: string; name: string; color: "blue" | "violet" | "rose" | "amber" | "emerald" | "cyan" | "orange" | "pink" | "indigo" | "teal" | "zinc"; category: "OPEN" | "ACTIVE" | "DONE"; order: number }>; replacements: { [key: string]: string } }) =>
            call<unknown>("PUT", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/settings/statuses`, { body }),
        /** List the snapshots of a roadmap */
        listSnapshots: (roadmapId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/snapshots`),
        /** Freeze the roadmap as a snapshot */
        postSnapshots: (roadmapId: string, body: { name: string }) =>
            call<unknown>("POST", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/snapshots`, { body }),
        /** Get a snapshot */
        getSnapshots: (roadmapId: string, snapshotId: string) =>
            call<unknown>("GET", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/snapshots/${encodeURIComponent(snapshotId)}`),
        /** Remove a snapshot */
        removeSnapshots: (roadmapId: string, snapshotId: string) =>
            call<unknown>("DELETE", `/api/v1/roadmaps/${encodeURIComponent(roadmapId)}/snapshots/${encodeURIComponent(snapshotId)}`),
        /** List the spaces in which the key may create projects; also needs projects:write */
        listConvertTargets: () =>
            call<unknown>("GET", `/api/v1/roadmaps/convert-targets`),
        /** List the objects the key may link to; needs the read scope of the kind asked for */
        listLinkTargets: (query?: { kind?: QueryValue; q?: QueryValue; cursor?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/roadmaps/link-targets`, { query }),
    };
}
