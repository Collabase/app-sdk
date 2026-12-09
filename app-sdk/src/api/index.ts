// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import { createApiCall, type ApiCallContext } from "./call";
import { createActivityClient } from "./activity";
import { createAttachmentsClient } from "./attachments";
import { createAutomationClient } from "./automation";
import { createBlogClient } from "./blog";
import { createCapacityClient } from "./capacity";
import { createCaptureClient } from "./capture";
import { createCommentsClient } from "./comments";
import { createCrmClient } from "./crm";
import { createDashboardsClient } from "./dashboards";
import { createDocsClient } from "./docs";
import { createFiltersClient } from "./filters";
import { createFinanceClient } from "./finance";
import { createGroupsClient } from "./groups";
import { createIntranetClient } from "./intranet";
import { createMeetingsClient } from "./meetings";
import { createNotificationsClient } from "./notifications";
import { createPortfoliosClient } from "./portfolios";
import { createProjectsClient } from "./projects";
import { createRegistryClient } from "./registry";
import { createReportsClient } from "./reports";
import { createRoadmapsClient } from "./roadmaps";
import { createSearchClient } from "./search";
import { createServiceClient } from "./service";
import { createSpacesClient } from "./spaces";
import { createSprintsClient } from "./sprints";
import { createTasksClient } from "./tasks";
import { createTestsClient } from "./tests";
import { createTimeClient } from "./time";

export type ApiClients = ReturnType<typeof createApiClients>;

/** One typed client per area of `/api/v1` an app may reach; the host still checks the scopes the manifest declares. */
export function createApiClients(ctx: ApiCallContext) {
    const call = createApiCall(ctx);
    return {
        activity: createActivityClient(call),
        attachments: createAttachmentsClient(call),
        automation: createAutomationClient(call),
        blog: createBlogClient(call),
        capacity: createCapacityClient(call),
        capture: createCaptureClient(call),
        comments: createCommentsClient(call),
        crm: createCrmClient(call),
        dashboards: createDashboardsClient(call),
        docs: createDocsClient(call),
        filters: createFiltersClient(call),
        finance: createFinanceClient(call),
        groups: createGroupsClient(call),
        intranet: createIntranetClient(call),
        meetings: createMeetingsClient(call),
        notifications: createNotificationsClient(call),
        portfolios: createPortfoliosClient(call),
        projects: createProjectsClient(call),
        registry: createRegistryClient(call),
        reports: createReportsClient(call),
        roadmaps: createRoadmapsClient(call),
        search: createSearchClient(call),
        service: createServiceClient(call),
        spaces: createSpacesClient(call),
        sprints: createSprintsClient(call),
        tasks: createTasksClient(call),
        tests: createTestsClient(call),
        time: createTimeClient(call),
    };
}
