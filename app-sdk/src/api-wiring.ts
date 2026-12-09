import { createApiClients } from "./api";
import { AppCallError } from "./api-client";
import type {
    ApiMethod,
    ApiPath,
    ApiRequester,
    ApiRequestInit,
    Envelope,
    HostServerContext,
    PlatformReply,
    ServerContext,
} from "./server-context";

const NO_API_STATUS = 503;

function missingApi(): ApiRequester {
    return {
        request: async () => {
            throw new AppCallError(
                NO_API_STATUS,
                "API_UNAVAILABLE",
                "The call has no token, so ctx.api is not available.",
            );
        },
    };
}

/**
 * Adds the typed clients to `ctx.api`. When the host names the areas the consented scopes reach, a client of any
 * other area throws a clear error instead of reaching the host and coming back as a bare 403.
 */
export function withApiClients(host: HostServerContext): ServerContext {
    const base = host.api ?? missingApi();
    const request = <T = unknown>(
        method: ApiMethod,
        path: ApiPath,
        init?: ApiRequestInit,
    ): Promise<PlatformReply<Envelope<T>>> => base.request<T>(method, path, init);
    const clients = createApiClients({ api: { request } });
    const declared = host.scopeAreas;
    if (declared) {
        for (const area of Object.keys(clients)) {
            if (declared.includes(area)) continue;
            Object.defineProperty(clients, area, {
                enumerable: false,
                get(): never {
                    throw new AppCallError(
                        403,
                        "SCOPE_NOT_DECLARED",
                        `The manifest declares no scope for the area "${area}".`,
                    );
                },
            });
        }
    }
    return { ...host, api: Object.assign(clients, { request }) };
}
