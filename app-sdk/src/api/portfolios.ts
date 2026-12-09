// Generated from /api/v1/openapi.json by scripts/generate-app-sdk-clients.ts. Do not edit.
import type { ApiCall, QueryValue } from "./call";

/** The `portfolios` area of `/api/v1`. */
export function createPortfoliosClient(call: ApiCall) {
    return {
        /** List the portfolios of the structure; the budget only with the finance view right */
        list: () =>
            call<unknown>("GET", `/api/v1/portfolios`),
        /** Change a portfolio; an app may change only name and description */
        update: (portfolioId: string, body: { name?: string; description?: string | null; icon?: string; parentId?: string | null; ownerId?: string | null; startDate?: string | null; endDate?: string | null; budgetAmount?: number | null; currency?: string }) =>
            call<unknown>("PATCH", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}`, { body }),
        /** Derived, overridden and effective light of a programme */
        listHealth: (portfolioId: string) =>
            call<unknown>("GET", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/health`),
        /** Override the programme light with a reason, or reset it with health null */
        putHealth: (portfolioId: string, body: { health: "ON_TRACK" | "AT_RISK" | "OFF_TRACK" | null; reason?: string }) =>
            call<unknown>("PUT", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/health`, { body }),
        /** List the quick filters of the portfolio */
        listQuickFilters: (portfolioId: string) =>
            call<unknown>("GET", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/quick-filters`),
        /** Add a quick filter to the portfolio */
        postQuickFilters: (portfolioId: string, body: { name: string; cqlText?: string; searchFilterId?: string; order?: number }) =>
            call<unknown>("POST", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/quick-filters`, { body }),
        /** Change a quick filter */
        updateQuickFilters: (portfolioId: string, id: string, body: { name?: string; cqlText?: string; searchFilterId?: string; order?: number }) =>
            call<unknown>("PATCH", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/quick-filters/${encodeURIComponent(id)}`, { body }),
        /** Remove a quick filter */
        removeQuickFilters: (portfolioId: string, id: string) =>
            call<unknown>("DELETE", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/quick-filters/${encodeURIComponent(id)}`),
        /** List the reports of a programme */
        listReports: (portfolioId: string) =>
            call<unknown>("GET", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/reports`),
        /** Open the report of a period or its next revision */
        postReports: (portfolioId: string, body: { year: number; month: number }) =>
            call<unknown>("POST", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/reports`, { body }),
        /** Get a report */
        getReports: (portfolioId: string, reportId: string) =>
            call<unknown>("GET", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/reports/${encodeURIComponent(reportId)}`),
        /** Change the texts of a draft report */
        updateReports: (portfolioId: string, reportId: string, body: { sections?: { overview?: string | Array<unknown>; objectiveAssessment?: string | Array<unknown>; results?: string | Array<unknown>; effort?: string | Array<unknown>; costs?: string | Array<unknown>; schedule?: string | Array<unknown>; problemsMeasures?: string | Array<unknown>; risks?: string | Array<unknown>; outlook?: string | Array<unknown>; managementAttentionReason?: string }; managementAttention?: boolean; healthOverridden?: boolean }) =>
            call<unknown>("PATCH", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/reports/${encodeURIComponent(reportId)}`, { body }),
        /** Send a draft report to its reviewer */
        postReportsSubmit: (portfolioId: string, reportId: string) =>
            call<unknown>("POST", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/reports/${encodeURIComponent(reportId)}/submit`),
        /** Programme risks and project risk figures */
        listRisks: (portfolioId: string) =>
            call<unknown>("GET", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/risks`),
        /** File a programme risk */
        postRisks: (portfolioId: string, body: { title: string; probability: number; impact: number }) =>
            call<unknown>("POST", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/risks`, { body }),
        /** Choose or clear the risk space */
        putRisks: (portfolioId: string, body: { riskSpaceId: string | null }) =>
            call<unknown>("PUT", `/api/v1/portfolios/${encodeURIComponent(portfolioId)}/risks`, { body }),
        /** Board of the projects of a portfolio */
        listBoard: (query?: { portfolioId?: QueryValue; cqlText?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/portfolios/board`, { query }),
        /** Gantt rows of the portfolios */
        listGantt: (query?: { portfolioId?: QueryValue; cqlText?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/portfolios/gantt`, { query }),
        /** Project overview of the portfolios */
        listOverview: (query?: { portfolioId?: QueryValue; attention?: QueryValue }) =>
            call<unknown>("GET", `/api/v1/portfolios/overview`, { query }),
    };
}
