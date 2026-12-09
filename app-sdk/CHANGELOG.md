# @getcollabase/app-sdk

## 0.2.0

### Minor Changes

- fbf59cf: Add the entry `@getcollabase/app-sdk/testing` with `hostContextForTests` and `idOf`, so the server functions of an app can be tested without the host.

### Patch Changes

- fbf59cf: Use icon names the instance resolves in the capability tour example. Lowercase names such as `task` showed the link icon.
- Updated dependencies [2b37cb8]
    - @getcollabase/app-contract@0.1.2

## 0.1.1

### Patch Changes

- fa601eb: Bundle the built files. Version 0.1.0 of both packages shipped entry files that imported files the build never wrote, so they could not be loaded.
- Updated dependencies [fa601eb]
    - @getcollabase/app-contract@0.1.1

## 0.1.0

### Minor Changes

- dead289: Give every server function the typed clients of the API on `ctx.api` (one per declared area), and add `useServerData` and `useCollectionData` hooks for pages.
- dead289: Add `ctx.platform.automation.emit` and the `emitTrigger` helper to the SDK, so an app reports a trigger its manifest declares and the rules of the workspace that listen to it start.
- dead289: Add the `@getcollabase/app-sdk/client` entry with `createAppClient`: sessions, endpoint calls, files in parts with resume, and ranged downloads for desktop apps and agents of an app.
- dead289: Add `ctx.ai` and `ctx.platform.ai.generate` with typed refusal codes, `aiGenerate` and `withCollabaseContext` to the SDK, and a local mock of the model call read from `.collabase/ai-mock.json` to the CLI.
- dead289: Add `ctx.platform.audit`, `ctx.platform.notify` (send and signal) and `ctx.platform.entityProperties` (get, put and delete) with their types, and the helpers `recordAudit`, `sendNotification`, `sendSignal` and `platformOutcome` that answer a missing capability, a refused input or a full rate window as a value.
- dead289: Add `ctx.search` to server functions: query, aggregate and page through the objects a person may see, with the search language, sort, columns and a cursor.
- dead289: Add `defineQueryFunction`, `defineExportFormat`, `exportTextFile` and `defineReportType` with typed arguments and answers, and `definePanel` and `defineMenuItem` for panels and menu entries.
- dead289: Add `defineGadget` and `useGadgetConfig`, so a gadget reads the settings it was placed with.
- dead289: Add the SDK of Collabase apps with definePage, defineServerFunction, invoke and the remote components.
- dead289: Add `ctx.platform.jobs` and `checkpoint` for background jobs: a job function stores its progress as a checkpoint and continues from it after a restart.
- dead289: Add `ctx.platform.leases`, `ctx.platform.files` and `ctx.platform.clients` to the server context, with their types.
- dead289: Add the host message `signal` and `signalTopicSchema` to the contract, and `useSignal` to the SDK, so a page reacts when an app function signals the open windows of a person.
- dead289: Add `useObjectIds()` and the `ObjectIds` type: a panel or page reads the ids of the object its window was opened for, such as `taskId` in the work item panel.
- dead289: Add the host message `changed` and the request `watch` to the contract, and `useWatch` to the SDK, so a page reads a collection or a job again when the host reports that it changed.

### Patch Changes

- Updated dependencies [930d6f1]
- Updated dependencies [b71e96a]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [37656b8]
- Updated dependencies [930d6f1]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [c83bba6]
- Updated dependencies [c83bba6]
- Updated dependencies [c83bba6]
    - @getcollabase/app-contract@0.1.0
