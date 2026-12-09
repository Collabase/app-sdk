// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `tests` area of `/api/v1`. */
export function createTestsClient(call: ApiCall) {
    return {
        /** The analysis with modules, requirements, cases and findings */
        getTestManagementAnalyses: (number: string) =>
            call<unknown>("GET", `/api/v1/test-management/analyses/${encodeURIComponent(number)}`),
        /** Applies a review finding */
        postTestManagementAnalysesFindings: (number: string, findingId: string) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/findings/${encodeURIComponent(findingId)}`),
        /** Sets a finding aside with a reason, or brings it back */
        updateTestManagementAnalysesFindings: (number: string, findingId: string, body: { action: "dismiss"; reason: string } | { action: "restore" }) =>
            call<unknown>("PATCH", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/findings/${encodeURIComponent(findingId)}`, { body }),
        /** Sets a hint aside */
        postTestManagementAnalysesHints: (number: string, body: { code: "REQUIREMENT_WITHOUT_CASES" | "CASE_WITHOUT_STEPS" | "OPEN_EXPECTED_RESULT" | "UNKNOWN_SOURCE" | "UNUSED_EXTRA_COLUMN" | "DUPLICATE_CASE_DROPPED" | "PARTIAL_COVERAGE"; target: string; reason: string | null; confirmed?: boolean }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/hints`, { body }),
        /** Brings a set-aside hint back */
        removeTestManagementAnalysesHints: (number: string, body: { code: "REQUIREMENT_WITHOUT_CASES" | "CASE_WITHOUT_STEPS" | "OPEN_EXPECTED_RESULT" | "UNKNOWN_SOURCE" | "UNUSED_EXTRA_COLUMN" | "DUPLICATE_CASE_DROPPED" | "PARTIAL_COVERAGE"; target: string }) =>
            call<unknown>("DELETE", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/hints`, { body }),
        /** Renames or re-describes a module */
        updateTestManagementAnalysesModules: (number: string, moduleId: string, body: { name?: string; description?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/modules/${encodeURIComponent(moduleId)}`, { body }),
        /** Adds a requirement to a module */
        postTestManagementAnalysesRequirements: (number: string, body: { moduleId: string; title: string }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/requirements`, { body }),
        /** Changes title or description of a requirement without a work item */
        updateTestManagementAnalysesRequirements: (number: string, requirementId: string, body: { title?: string; description?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/requirements/${encodeURIComponent(requirementId)}`, { body }),
        /** Removes a requirement without a work item */
        removeTestManagementAnalysesRequirements: (number: string, requirementId: string) =>
            call<unknown>("DELETE", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/requirements/${encodeURIComponent(requirementId)}`),
        /** Queues the AI to add cases of one design type */
        postTestManagementAnalysesRequirementsComplement: (number: string, requirementId: string, body: { designType: "POSITIVE" | "VARIANT" | "NEGATIVE" | "NON_FUNCTIONAL" }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/requirements/${encodeURIComponent(requirementId)}/complement`, { body }),
        /** Queues a new generation of the cases of one requirement */
        postTestManagementAnalysesRequirementsRegenerate: (number: string, requirementId: string) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/requirements/${encodeURIComponent(requirementId)}/regenerate`),
        /** Queues an AI review of the analysis or of one requirement */
        postTestManagementAnalysesReview: (number: string, body: { requirementId: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/review`, { body }),
        /** The ids of the cases a CQL query matches (`cqlText`) */
        listTestManagementAnalysesTestCases: (number: string) =>
            call<unknown>("GET", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/test-cases`),
        /** Adds a case to a requirement by hand */
        postTestManagementAnalysesTestCases: (number: string, body: { requirementId: string; title: string; designType?: "POSITIVE" | "VARIANT" | "NEGATIVE" | "NON_FUNCTIONAL" }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/test-cases`, { body }),
        /** Edits a designed case */
        updateTestManagementAnalysesTestCases: (number: string, caseId: string, body: { title: string; description: string | null; precondition: string | null; testData: string | null; expectedResult: string; designType: "POSITIVE" | "VARIANT" | "NEGATIVE" | "NON_FUNCTIONAL"; priority: "HIGH" | "MEDIUM" | "LOW"; automationPotential: "HIGH" | "MEDIUM" | "LOW"; estimatedMinutes: number | null; basis: "DOCUMENTED" | "DERIVED"; section: string | null; extra: { [key: string]: string }; steps: Array<{ action: string; expectedResult: string | null }> }) =>
            call<unknown>("PATCH", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/test-cases/${encodeURIComponent(caseId)}`, { body }),
        /** Queues the AI to write the steps of a case */
        postTestManagementAnalysesTestCasesSteps: (number: string, caseId: string) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/test-cases/${encodeURIComponent(caseId)}/steps`),
        /** Creates work items from requirements; answers 201 */
        postTestManagementAnalysesTransferRequirements: (number: string, body: { requirementIds: Array<string>; projectId: string; taskTypeId: string }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/transfer/requirements`, { body }),
        /** Creates test cases of a test project from designed cases; answers 201 */
        postTestManagementAnalysesTransferTestCases: (number: string, body: { testCaseIds: Array<string>; spaceId: string; target: { kind: "existing"; testProjectId: string } | { kind: "new"; name: string } }) =>
            call<unknown>("POST", `/api/v1/test-management/analyses/${encodeURIComponent(number)}/transfer/test-cases`, { body }),
        /** The case with its current version and open draft */
        getTestManagementCases: (ref: string) =>
            call<unknown>("GET", `/api/v1/test-management/cases/${encodeURIComponent(ref)}`),
        /** Folder and owner */
        updateTestManagementCases: (ref: string, body: { folderId?: string | null; ownerId?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/test-management/cases/${encodeURIComponent(ref)}`, { body }),
        /** Only a case that was never executed */
        removeTestManagementCases: (ref: string) =>
            call<unknown>("DELETE", `/api/v1/test-management/cases/${encodeURIComponent(ref)}`),
        /** Operation */
        postTestManagementCasesArchive: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/archive`),
        /** A copy in the same or another project of the space */
        postTestManagementCasesClone: (ref: string, body: { projectId?: string; folderId?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/clone`, { body }),
        /** Saves the open version; 409 when someone else saved or it is in review */
        putTestManagementCasesDraft: (ref: string, body: { content: { title: string; precondition?: string | null; testData?: string | null; priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"; type?: "MANUAL" | "AUTOMATED" | "EXPLORATORY"; designTechnique?: "POSITIVE" | "VARIANT" | "NEGATIVE" | "NON_FUNCTIONAL" | null; automationPotential?: "HIGH" | "MEDIUM" | "LOW" | null; estimateMinutes?: number | null; steps?: Array<{ action: string; expectedResult?: string | null; testData?: string | null; callCaseId?: string | null }> }; baseUpdatedAt?: string | null }) =>
            call<unknown>("PUT", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/draft`, { body }),
        /** Throws the open version away */
        removeTestManagementCasesDraft: (ref: string) =>
            call<unknown>("DELETE", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/draft`),
        /** Sends the draft to review */
        postTestManagementCasesDraftSubmit: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/draft/submit`),
        /** Takes the version back from review */
        postTestManagementCasesDraftWithdraw: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/draft/withdraw`),
        /** The files attached to a case (at most 10) */
        listTestManagementCasesEvidence: (ref: string) =>
            call<unknown>("GET", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/evidence`),
        /** Attach one image or PDF (multipart field `file`, up to 25 MB, at most 10 per case) */
        postTestManagementCasesEvidence: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/evidence`),
        /** The work items and requirements a case covers; hidden targets show as inaccessible */
        listTestManagementCasesLinks: (ref: string) =>
            call<unknown>("GET", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/links`),
        /** Links the case to a work item or a requirement */
        postTestManagementCasesLinks: (ref: string, body: { taskId?: string; requirementId?: string }) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/links`, { body }),
        /** To another project of the space; the old key stays as an alias */
        postTestManagementCasesMove: (ref: string, body: { projectId: string; folderId?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/move`, { body }),
        /** Operation */
        postTestManagementCasesRestore: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/restore`),
        /** The versions of a case, newest first (at most 50) */
        listTestManagementCasesVersions: (ref: string) =>
            call<unknown>("GET", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/versions`),
        /** One version with its steps */
        getTestManagementCasesVersions: (ref: string, number: string) =>
            call<unknown>("GET", `/api/v1/test-management/cases/${encodeURIComponent(ref)}/versions/${encodeURIComponent(number)}`),
        /** The cycle with its counters */
        getTestManagementCycles: (ref: string) =>
            call<unknown>("GET", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}`),
        /** Name, release, dates, owner of an open cycle */
        updateTestManagementCycles: (ref: string, body: { name?: string; releaseId?: string | null; projectId?: string | null; startsAt?: string | null; endsAt?: string | null; ownerId?: string | null }) =>
            call<unknown>("PATCH", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}`, { body }),
        /** Operation */
        postTestManagementCyclesClose: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}/close`),
        /** The executions of a cycle, filtered */
        listTestManagementCyclesExecutions: (ref: string, query?: { state?: QueryValue; assigneeId?: QueryValue; category?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}/executions`, { query }),
        /** Hands executions to a person or to nobody */
        postTestManagementCyclesExecutionsAssign: (ref: string, body: { executionIds: Array<string>; assigneeId: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}/executions/assign`, { body }),
        /** Moves executions without results to the newest version */
        postTestManagementCyclesExecutionsLift: (ref: string, body: { executionIds?: Array<string> }) =>
            call<unknown>("POST", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}/executions/lift`, { body }),
        /** One execution per active case with an approved version */
        postTestManagementCyclesPlan: (ref: string, body: { caseIds?: Array<string>; folderIds?: Array<string>; allActive?: boolean; assigneeId?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}/plan`, { body }),
        /** Operation */
        postTestManagementCyclesReopen: (ref: string) =>
            call<unknown>("POST", `/api/v1/test-management/cycles/${encodeURIComponent(ref)}/reopen`),
        /** The file itself, always as a download with a type the app chose, never one inferred from the name */
        getTestManagementEvidence: (evidenceId: string) =>
            call<unknown>("GET", `/api/v1/test-management/evidence/${encodeURIComponent(evidenceId)}`),
        /** Removes a file; the person who added it or a planner may */
        removeTestManagementEvidence: (evidenceId: string) =>
            call<unknown>("DELETE", `/api/v1/test-management/evidence/${encodeURIComponent(evidenceId)}`),
        /** The executions assigned to the caller, in open cycles */
        listTestManagementExecutions: () =>
            call<unknown>("GET", `/api/v1/test-management/executions`),
        /** The execution with the frozen version, its steps and the result log */
        getTestManagementExecutions: (id: string) =>
            call<unknown>("GET", `/api/v1/test-management/executions/${encodeURIComponent(id)}`),
        /** The text a work item starts with for a failed step; ai=true adds a one-sentence title from the model */
        listTestManagementExecutionsBugDraft: (id: string) =>
            call<unknown>("GET", `/api/v1/test-management/executions/${encodeURIComponent(id)}/bug-draft`),
        /** The work items raised from this execution */
        listTestManagementExecutionsBugs: (id: string) =>
            call<unknown>("GET", `/api/v1/test-management/executions/${encodeURIComponent(id)}/bugs`),
        /** Links an existing work item, optionally to one step */
        postTestManagementExecutionsBugs: (id: string) =>
            call<unknown>("POST", `/api/v1/test-management/executions/${encodeURIComponent(id)}/bugs`),
        /** The files attached to an execution */
        listTestManagementExecutionsEvidence: (id: string) =>
            call<unknown>("GET", `/api/v1/test-management/executions/${encodeURIComponent(id)}/evidence`),
        /** One image or PDF as multipart `file`, optionally for one `resultId` */
        postTestManagementExecutionsEvidence: (id: string) =>
            call<unknown>("POST", `/api/v1/test-management/executions/${encodeURIComponent(id)}/evidence`),
        /** The assignee column on the to-do board */
        updateTestManagementExecutionsKanbanStage: (id: string) =>
            call<unknown>("PATCH", `/api/v1/test-management/executions/${encodeURIComponent(id)}/kanban-stage`),
        /** Appends a result; a repeated clientResultId answers 200 with the stored one */
        postTestManagementExecutionsResults: (id: string, body: { category: "PASSED" | "FAILED" | "BLOCKED" | "SKIPPED" | "IN_PROGRESS" | "NOT_RUN"; statusId?: string | null; stepOrder?: number | null; iteration?: number; iterationLabel?: string | null; actualResult?: string | null; comment?: string | null; occurredAt?: string | null; clientResultId?: string | null; attempt?: number; durationMs?: number | null }) =>
            call<unknown>("POST", `/api/v1/test-management/executions/${encodeURIComponent(id)}/results`, { body }),
        /** Start, pause or resume */
        postTestManagementExecutionsState: (id: string) =>
            call<unknown>("POST", `/api/v1/test-management/executions/${encodeURIComponent(id)}/state`),
        /** Rename, reorder or move a folder */
        updateTestManagementFolders: (folderId: string, body: { name?: string; parentId?: string | null; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/test-management/folders/${encodeURIComponent(folderId)}`, { body }),
        /** An empty folder */
        removeTestManagementFolders: (folderId: string) =>
            call<unknown>("DELETE", `/api/v1/test-management/folders/${encodeURIComponent(folderId)}`),
        /** Status, counts and the reason of a failure */
        getTestManagementImports: (importId: string) =>
            call<unknown>("GET", `/api/v1/test-management/imports/${encodeURIComponent(importId)}`),
        /** The newest cycle of each test project the caller may read, at most 8 */
        listTestManagementLatestCycles: () =>
            call<unknown>("GET", `/api/v1/test-management/latest-cycles`),
        /** Operation */
        removeTestManagementLinks: (linkId: string) =>
            call<unknown>("DELETE", `/api/v1/test-management/links/${encodeURIComponent(linkId)}`),
        /** Takes the current text of the target as the covered one */
        postTestManagementLinksConfirm: (linkId: string) =>
            call<unknown>("POST", `/api/v1/test-management/links/${encodeURIComponent(linkId)}/confirm`),
        /** The test projects of a space the caller may read */
        listTestManagementProjects: (query?: { spaceId?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects`, { query }),
        /** A test project with a key prefix; needs the right to manage test sets */
        postTestManagementProjects: (body: { spaceId: string; name: string; keyPrefix: string; description?: string | null; icon?: string }) =>
            call<unknown>("POST", `/api/v1/test-management/projects`, { body }),
        /** One test project, 404 for a caller who may not read it */
        getTestManagementProjects: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}`),
        /** Archives the project */
        postTestManagementProjectsArchive: (projectId: string) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/archive`),
        /** A page of cases, filtered, ordered by number */
        listTestManagementProjectsCases: (projectId: string, query?: { folderId?: QueryValue; deep?: QueryValue; kind?: QueryValue; status?: QueryValue; priority?: QueryValue; q?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/cases`, { query }),
        /** A case with its first version as draft */
        postTestManagementProjectsCases: (projectId: string, body: { title: string; precondition?: string | null; testData?: string | null; priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"; type?: "MANUAL" | "AUTOMATED" | "EXPLORATORY"; designTechnique?: "POSITIVE" | "VARIANT" | "NEGATIVE" | "NON_FUNCTIONAL" | null; automationPotential?: "HIGH" | "MEDIUM" | "LOW" | null; estimateMinutes?: number | null; steps?: Array<{ action: string; expectedResult?: string | null; testData?: string | null; callCaseId?: string | null }>; folderId?: string | null; kind?: "CASE" | "SHARED_STEP"; ownerId?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/cases`, { body }),
        /** Pull what changed since a point in time (cases, folders or removals), a page at a time in order of change; ask for `since` = the `serverTime` of the last pull */
        listTestManagementProjectsChanges: (projectId: string, query?: { entity?: QueryValue; since?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/changes`, { query }),
        /** Coverage of requirements and work items by one shared definition */
        listTestManagementProjectsCoverage: (projectId: string, query?: { releaseId?: QueryValue; targetKind?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/coverage`, { query }),
        /** A page of cycles with their counters, newest first */
        listTestManagementProjectsCycles: (projectId: string, query?: { status?: QueryValue; releaseId?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/cycles`, { query }),
        /** A cycle, empty until cases are planned */
        postTestManagementProjectsCycles: (projectId: string, body: { name: string; releaseId?: string | null; projectId?: string | null; startsAt?: string | null; endsAt?: string | null; ownerId?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/cycles`, { body }),
        /** The project as a CSV file for the archive (cases or executions); needs the right to configure it */
        listTestManagementProjectsExport: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/export`),
        /** The whole folder tree in one call */
        listTestManagementProjectsFolders: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/folders`),
        /** A folder, at most 10 levels deep */
        postTestManagementProjectsFolders: (projectId: string, body: { name: string; parentId?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/folders`, { body }),
        /** Green, red or no data for a release */
        listTestManagementProjectsGate: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/gate`),
        /** The imports of a project with shard progress, newest first */
        listTestManagementProjectsImports: (projectId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/imports`, { query }),
        /** One shard of a CI run */
        postTestManagementProjectsImports: (projectId: string) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/imports`),
        /** Work items and requirements a case can be linked to */
        listTestManagementProjectsLinkTargets: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/link-targets`),
        /** The links of a project, suspect ones by default */
        listTestManagementProjectsLinks: (projectId: string, query?: { state?: QueryValue; cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/links`, { query }),
        /** The members of the space of the project */
        listTestManagementProjectsPeople: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/people`),
        /** Restores an archived project */
        postTestManagementProjectsRestore: (projectId: string) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/restore`),
        /** Who holds which role in the project */
        listTestManagementProjectsRoles: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/roles`),
        /** The rules of the project */
        listTestManagementProjectsSettings: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/settings`),
        /** The daily result counts of a project, oldest first */
        listTestManagementProjectsStats: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/stats`),
        /** The statuses a result can carry */
        listTestManagementProjectsStatusDefinitions: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/status-definitions`),
        /** Replaces the project's own statuses; the system statuses stay */
        putTestManagementProjectsStatusDefinitions: (projectId: string, body: { items: Array<{ id?: string; name: string; category: "PASSED" | "FAILED" | "BLOCKED" | "SKIPPED" | "IN_PROGRESS" | "NOT_RUN"; isActive?: boolean }> }) =>
            call<unknown>("PUT", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/status-definitions`, { body }),
        /** Push folders and cases by the client's own identifiers; the same push twice changes nothing. A change on a revision other than the current one is a 409 with the conflicting entries and nothing is saved. At most 500 cases, 200 folders and 10 MB */
        postTestManagementProjectsSync: (projectId: string, body: { folders?: Array<{ externalId: string; name: string; parentExternalId?: string | null }>; cases?: Array<{ title: string; precondition?: string | null; testData?: string | null; priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"; type?: "MANUAL" | "AUTOMATED" | "EXPLORATORY"; designTechnique?: "POSITIVE" | "VARIANT" | "NEGATIVE" | "NON_FUNCTIONAL" | null; automationPotential?: "HIGH" | "MEDIUM" | "LOW" | null; estimateMinutes?: number | null; steps?: Array<{ action: string; expectedResult?: string | null; testData?: string | null; callCaseId?: string | null }>; externalId: string; folderExternalId?: string | null; baseRevision?: string | null; kind?: "CASE" | "SHARED_STEP"; datasetId?: string | null; datasetPin?: string | null }> }) =>
            call<unknown>("POST", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/sync`, { body }),
        /** Tests from imports that no case claims yet */
        listTestManagementProjectsUnmatched: (projectId: string) =>
            call<unknown>("GET", `/api/v1/test-management/projects/${encodeURIComponent(projectId)}/unmatched`),
        /** The releases of a space, for cycles and the gate */
        listTestManagementReleases: () =>
            call<unknown>("GET", `/api/v1/test-management/releases`),
        /** Create a release (version) of the space */
        postTestManagementReleases: (body: { spaceId: string; name: string; releaseDate?: string | null }) =>
            call<unknown>("POST", `/api/v1/test-management/releases`, { body }),
        /** A new result that replaces the old one; the reason is required */
        postTestManagementResultsCorrect: (id: string, body: { category: "PASSED" | "FAILED" | "BLOCKED" | "SKIPPED" | "IN_PROGRESS" | "NOT_RUN"; actualResult?: string | null; comment?: string | null; reason: string }) =>
            call<unknown>("POST", `/api/v1/test-management/results/${encodeURIComponent(id)}/correct`, { body }),
        /** Text of an uploaded PDF or DOCX (multipart `spaceId` and `file`); the file is not kept */
        postTestManagementSourcesExtract: () =>
            call<unknown>("POST", `/api/v1/test-management/sources/extract`),
        /** The cases that cover a work item and their latest status */
        listTestManagementTasksTests: (taskId: string) =>
            call<unknown>("GET", `/api/v1/test-management/tasks/${encodeURIComponent(taskId)}/tests`),
        /** The projects and work item types an analysis can transfer into (`purpose`, `spaceId`, `projectId`) */
        listTestManagementTransferTargets: () =>
            call<unknown>("GET", `/api/v1/test-management/transfer-targets`),
        /** Create a case, link an existing one, or ignore the test */
        postTestManagementUnmatchedResolve: (id: string, body: { action: "create" | "link" | "ignore"; caseId?: string }) =>
            call<unknown>("POST", `/api/v1/test-management/unmatched/${encodeURIComponent(id)}/resolve`, { body }),
    };
}
