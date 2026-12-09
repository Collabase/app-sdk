// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `spaces` area of `/api/v1`. */
export function createSpacesClient(call: ApiCall) {
    return {
        /** List the spaces the key's owner sees, newest first */
        list: (query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/spaces`, { query }),
        /** The settings of one space the key's owner may view */
        get: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}`),
        /** The gadgets on the home page of the space */
        listCockpit: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/cockpit`),
        /** List the custom fields the space can use */
        listCustomFields: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/custom-fields`),
        /** The global field collections with their fields and whether the space uses them */
        listFieldCollections: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/field-collections`),
        /** List the groups with access to the space; needs the right to manage the members */
        listGroups: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/groups`),
        /** List the labels of the space */
        listLabels: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/labels`),
        /** List the people of the space with their role */
        listMembers: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/members`),
        /** The rights of the person behind the key in the space */
        listMyPermissions: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/my-permissions`),
        /** The chat channels bound to the space; needs the right to manage the space settings */
        listNotificationChannels: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/notification-channels`),
        /** The risk register of the space with its matrix; answers 404 while the risk module is off */
        listRisks: (spaceId: string, query?: { schemaId?: QueryValue; projectSlug?: QueryValue; critical?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/risks`, { query }),
        /** List the roles of the space with their members; needs the right to manage the members */
        listRoles: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/roles`),
        /** The defaults new work items of the space start with; needs the right to create work items */
        listTaskDefaults: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/task-defaults`),
        /** The work item types of the space with their field collections */
        listTaskTypes: (spaceId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/task-types`),
        /** The custom fields of one work item type of the space */
        listTaskTypesFields: (spaceId: string, typeId: string) =>
            call<unknown>("GET", `/api/v1/spaces/${encodeURIComponent(spaceId)}/task-types/${encodeURIComponent(typeId)}/fields`),
    };
}
