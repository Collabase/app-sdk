# @getcollabase/app-cli

## 0.1.1

### Patch Changes

- Updated dependencies [fa601eb]
    - @getcollabase/app-contract@0.1.1

## 0.1.0

### Minor Changes

- 930d6f1: Generate the manifest from the folder structure and the define calls, and add the build, package and logs commands with the checks of the upload.
- 930d6f1: Check panels, menu entries, query functions, report types and export formats against their code: a missing view, a key that differs from its file, a function without a declaration or one that the server bundle does not import.
- 930d6f1: Add the collabase command line with dev and status, the dev instance compose file, the watch build and the dev package upload.
- 930d6f1: Read panels, menu items, gadgets, event subscriptions, triggers, actions, webhooks, jobs, query functions, report types and export formats from the app sources into the manifest, and point each finding at the file of the entry.
- 930d6f1: Sign packages: `collabase keys generate` creates an Ed25519 key pair and `collabase package --sign-key <file>` (or `COLLABASE_SIGN_KEY`) adds a `signature.json` over `checksums.json`.
- dead289: Add `ctx.ai` and `ctx.platform.ai.generate` with typed refusal codes, `aiGenerate` and `withCollabaseContext` to the SDK, and a local mock of the model call read from `.collabase/ai-mock.json` to the CLI.

### Patch Changes

- 930d6f1: Stop reporting inline `type` imports and generics such as `useState<Counts>(...)` as unknown components.
- 930d6f1: The source check now also reads `ctx.platform.audit`, `ctx.platform.notify`, `ctx.platform.ai` and `ctx.platform.search` as uses of the capabilities audit, notify, ai and search.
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
