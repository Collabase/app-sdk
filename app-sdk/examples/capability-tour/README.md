# Capability tour

A sample app for Collabase that uses every capability of the platform once, in one small domain: a list of ideas that people add, vote on, link to work items and pages, summarize and export. It is the source of the code in the recipes of the developer documentation, so each piece is short and stands on its own.

The folder is a normal app project. It builds and packages like any app:

```sh
collabase build     # checks the folder and bundles the page code and the server functions
collabase package   # writes dist/capability-tour-1.0.0.zip, the file you upload in the App Store
```

`@getcollabase/collakit` ships its code in `dist/`. Build it first with `npm run build` inside the CollaKit package.

Upload the zip, switch the app on for a space and grant the permissions it asks for: reads `tasks`, `docs`, `projects`, `search`, writes `tasks`, the capabilities `notify`, `audit`, `ai`, `search`, and sending content to the AI.

## Which file shows which feature

| Feature                          | Where                                                                                  | What it shows                                                                                             |
| -------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Pages                            | `src/pages/home.tsx`, `src/pages/ideas.tsx`                                            | `definePage`, the page entries in `package.json`                                                          |
| Elements of CollaKit             | `src/pages/home.tsx`, `src/ui/*.tsx`                                                   | `Stat`, `Chart`, `Grid`, `PageHeader`, `RecordTable`, `TextField`, `Alert` from `@getcollabase/collakit`  |
| Table with a data source         | `src/ui/idea-table.tsx`, `listIdeas` in `src/functions/ideas.server.ts`                | `RecordTable` reads pages from a server function; a row action calls `voteIdea`                           |
| Panels                           | `src/panels/page.panel/`, `src/panels/project.panel/`                                  | `definePanel`: the kind and id of the object arrive as `entity`                                           |
| Work item panel                  | `src/panels/task-ideas.json`, `src/pages/task-ideas.tsx`                               | A JSON file in `src/panels/` that opens the page with the same key                                        |
| Menu entry and action bar button | `src/menu-items/`, `src/functions/locations.server.ts`                                 | `defineMenuItem`: a message, or `navigate` to a page of the app                                           |
| Gadget                           | `src/gadgets/idea-stats.{json,tsx}`                                                    | `defineGadget` with a settings schema the person fills in                                                 |
| Settings                         | `src/settings/global.json`, `space.json`                                               | Settings of the instance and of a space, read with `ctx.platform.settings`                                |
| Server functions                 | `src/functions/*.server.ts`, `src/server.ts`                                           | `defineServerFunction`, called by pages through `invoke`                                                  |
| Collections                      | `src/collections.json`, `src/functions/ideas-store.ts`                                 | Indexed fields, a searchable title and text, a patch with `expectedUpdatedAt`                             |
| Entity properties                | `promoteToIdea` in `src/functions/locations.server.ts`                                 | A value the app keeps on a work item                                                                      |
| Search                           | `openTasks` in `src/functions/ideas.server.ts`, `searchable` in `src/collections.json` | `searchQuery` and `searchAggregate` with the rights of the person; the app's own ideas are searchable too |
| Query function                   | `src/query-functions/ideasWithVotes.json`, `src/functions/extensions.server.ts`        | `defineQueryFunction`: `capability_tour.ideasWithVotes(2)` in a filter                                    |
| Report type                      | `src/report-types/ideas-report.json`, `src/pages/ideas-report.tsx`                     | `defineReportType`: a view that receives the project id                                                   |
| Export format                    | `src/export-formats/ideas-csv.json`, `src/functions/extensions.server.ts`              | `defineExportFormat` and `exportTextFile`, rows in blocks                                                 |
| Events                           | `src/events/new-bugs.json`, `onEvent`                                                  | A subscription with a filter, stored once per event id                                                    |
| Triggers                         | `src/triggers/idea-popular.json`, `src/functions/platform-effects.ts`                  | `emitTrigger` with an idempotency key                                                                     |
| Actions                          | `src/actions/create-idea.json`, `onAction`                                             | An automation building block that creates an idea                                                         |
| Webhook                          | `src/webhooks/idea-intake.json`, `onWebhook`                                           | An endpoint that takes `{ "title": "..." }` once per delivery                                             |
| Jobs                             | `src/jobs/`, `src/functions/jobs.server.ts`                                            | A scheduled job with `checkpoint` and `done`, and a job started on demand with an idempotency key         |
| Notifications                    | `announcePopular` in `src/functions/platform-effects.ts`                               | `sendNotification` with texts in two languages                                                            |
| Audit                            | `announcePopular`                                                                      | `recordAudit` without personal data                                                                       |
| Realtime                         | `sendSignal` in `announcePopular`, `useSignal` and `useWatch` in the pages             | A signal and a collection watch refresh open windows without carrying data                                |
| AI                               | `summarizeIdeas` in `src/functions/ideas.server.ts`                                    | `aiGenerate` with Collabase content in `context`, never in the prompt                                     |
| API clients                      | `createTaskFor`, `promoteToIdea`, `ideaFromPage`                                       | `createApiClients(ctx)`: typed clients over `ctx.api`, limited to the declared areas                      |
| Texts                            | `i18n/*.json`                                                                          | English is required, German, French and Italian fall back to English                                      |

## Notes

- A function answers the values the platform gives as outcomes (`ok`, `capability_missing`, `rate_limited`): none of the platform calls here throws for a refusal.
- Every side effect carries an id that repeats on a retry, so a delivery that arrives twice changes nothing twice.
- The panel of a work item reads the id of the work item with `useObjectIds()`, so `task-ideas` lists the ideas of that item.
