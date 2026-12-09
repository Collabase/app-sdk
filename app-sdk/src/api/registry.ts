// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `registry` area of `/api/v1`. */
export function createRegistryClient(call: ApiCall) {
    return {
        /** List the registry schemas the key's owner may open, newest first */
        listSchemas: (query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas`, { query }),
        /** Create a schema; the key's owner becomes its admin and needs registry admin access */
        postSchemas: (body: { name: string; description?: string; icon?: string; color?: string }) =>
            call<unknown>("POST", `/api/v1/registry/schemas`, { body }),
        /** Get a schema with its object types and fields */
        getSchemas: (schemaId: string) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}`),
        /** Change a schema; needs the admin role in the schema */
        updateSchemas: (schemaId: string, body: { name?: string; description?: string; icon?: string; color?: string }) =>
            call<unknown>("PATCH", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}`, { body }),
        /** List the objects of one object type */
        listSchemasObjects: (schemaId: string, typeId: string, query?: { cursor?: QueryValue; limit?: QueryValue; search?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/${encodeURIComponent(typeId)}/objects`, { query }),
        /** Create an object; needs the contributor role in the schema */
        postSchemasObjects: (schemaId: string, typeId: string, body: { label?: string; fieldValues?: { [key: string]: string } }) =>
            call<unknown>("POST", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/${encodeURIComponent(typeId)}/objects`, { body }),
        /** List the imports of a schema, newest first */
        listSchemasImports: (schemaId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/imports`, { query }),
        /** Run an earlier import again with its stored file and mapping */
        postSchemasImportsRerun: (schemaId: string, importId: string) =>
            call<unknown>("POST", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/imports/${encodeURIComponent(importId)}/rerun`),
        /** Import a CSV file into one object type (multipart: file, objectTypeId and config as a JSON text with delimiter, encoding, hasHeaderRow, columnMapping, identifierColumnName, identifierFieldId) */
        postSchemasImportsExecute: (schemaId: string) =>
            call<unknown>("POST", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/imports/execute`),
        /** Read the headers and first rows of a CSV file, nothing is written (multipart: file, optional delimiter and encoding) */
        postSchemasImportsPreview: (schemaId: string) =>
            call<unknown>("POST", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/imports/preview`),
        /** List the object types of a schema */
        listSchemasObjectTypes: (schemaId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/object-types`, { query }),
        /** Create an object type; needs the editor role in the schema */
        postSchemasObjectTypes: (schemaId: string, body: { name: string; icon?: string; color?: string; description?: string; keyPrefix?: string }) =>
            call<unknown>("POST", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/object-types`, { body }),
        /** Get an object type with its fields */
        getSchemasObjectTypes: (schemaId: string, typeId: string) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/object-types/${encodeURIComponent(typeId)}`),
        /** Change an object type and add or remove one field */
        updateSchemasObjectTypes: (schemaId: string, typeId: string, body: { name?: string; icon?: string; color?: string; description?: string; keyPrefix?: string; addField?: { name: string; type: "TEXT" | "TEXTAREA" | "NUMBER" | "DATE" | "SELECT" | "MULTI_SELECT" | "CHECKBOX" | "URL" | "EMAIL" | "USER" | "PHONE" | "CURRENCY" | "RATING" | "PROGRESS" | "RELATION" | "MULTI_USER" | "OBJECT_RELATION" | "REGISTRY_OBJECT" | "LOCATION" | "PRIORITY"; description?: string; options?: Array<{ label: string; value: string }>; isRequired?: boolean; isUnique?: boolean; isLabel?: boolean }; removeFieldId?: string }) =>
            call<unknown>("PATCH", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/object-types/${encodeURIComponent(typeId)}`, { body }),
        /** Delete an object type with its objects */
        removeSchemasObjectTypes: (schemaId: string, typeId: string) =>
            call<unknown>("DELETE", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/object-types/${encodeURIComponent(typeId)}`),
        /** List the objects of a schema, optionally of one type */
        listSchemasObjectsBySchemaId: (schemaId: string, query?: { cursor?: QueryValue; limit?: QueryValue; search?: QueryValue; typeId?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/objects`, { query }),
        /** Get an object with its field values */
        getSchemasObjects: (schemaId: string, objectId: string) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/objects/${encodeURIComponent(objectId)}`),
        /** Change the label and field values of an object */
        updateSchemasObjects: (schemaId: string, objectId: string, body: { label?: string; fieldValues?: Array<{ customFieldId: string; value: string }> }) =>
            call<unknown>("PATCH", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/objects/${encodeURIComponent(objectId)}`, { body }),
        /** Delete an object */
        removeSchemasObjects: (schemaId: string, objectId: string) =>
            call<unknown>("DELETE", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/objects/${encodeURIComponent(objectId)}`),
        /** List the change history of an object */
        listSchemasObjectsHistory: (schemaId: string, objectId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/objects/${encodeURIComponent(objectId)}/history`, { query }),
        /** List the visible work items that reference an object */
        listSchemasObjectsLinkedTasks: (schemaId: string, objectId: string) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/objects/${encodeURIComponent(objectId)}/linked-tasks`),
        /** List the relations between object types */
        listSchemasRelations: (schemaId: string, query?: { cursor?: QueryValue; limit?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/relations`, { query }),
        /** Create a relation with a link field on each type */
        postSchemasRelations: (schemaId: string, body: { fromTypeId: string; toTypeId: string; labelFrom: string; labelTo: string; cardinality?: "ONE_TO_ONE" | "ONE_TO_MANY" | "MANY_TO_MANY" }) =>
            call<unknown>("POST", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/relations`, { body }),
        /** Change the labels or cardinality of a relation */
        updateSchemasRelations: (schemaId: string, relationId: string, body: { labelFrom?: string; labelTo?: string; cardinality?: "ONE_TO_ONE" | "ONE_TO_MANY" | "MANY_TO_MANY" }) =>
            call<unknown>("PATCH", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/relations/${encodeURIComponent(relationId)}`, { body }),
        /** Delete a relation and its link fields */
        removeSchemasRelations: (schemaId: string, relationId: string) =>
            call<unknown>("DELETE", `/api/v1/registry/schemas/${encodeURIComponent(schemaId)}/relations/${encodeURIComponent(relationId)}`),
    };
}
