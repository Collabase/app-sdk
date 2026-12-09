# Collabase app project

This is a Collabase app: a folder of TypeScript and React code that runs inside a Collabase instance. Read this file before you change anything. It holds the facts and the rules that every coding agent needs; the commands and limits below are the real ones of the `collabase` command line.

## Commands

| Command                | What it does                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `npm run dev`          | Starts a local instance in Docker (needs Docker, no licence), builds on every change and uploads it. Run it again after you saved an API key. |
| `npx collabase stop`   | Stops the dev instance and keeps its data; `--volumes` deletes the data too. |
| `npm run build`        | Checks the app against the rules of the upload and writes `dist/manifest.json`.                                   |
| `npm run package`      | Builds and writes `dist/<slug>-<version>.zip`.                                                                    |
| `npm run logs`         | Prints the failed runs of the installed app. Needs an API key in `COLLABASE_API_KEY` or `.collabase/api-key`.     |
| `npm run typecheck`    | Checks the types against the SDK.                                                                                 |
| `npx collabase status` | Prints the status of the installed app as JSON.                                                                   |

`collabase --help` and `--version` work, and `--dir` is optional. There is no other `collabase` command. Do not invent commands or options. Run `npm run build` after every change and fix what it reports before you go on: it prints `<file>:<line>: <reason>`.

## Layout

| Path                              | Content                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| `package.json`, field `collabase` | App id, vendor, permissions, page titles and icons. No other property is accepted. |
| `src/pages/<key>.tsx`             | One page per file; `definePage` names the same key.                                |
| `src/server.ts`                   | Server functions, one `defineServerFunction` per exported name.                    |
| `src/settings/global.json`        | Settings schema, drawn as a form by the platform.                                  |
| `src/collections.json`            | Collections of documents.                                                          |
| `i18n/en.json`                    | Texts. English is required.                                                        |

Nobody writes `manifest.json`: the build generates it. Raise `version` in `package.json` before every new upload.

## Rules

- Pages use only elements of the catalog and the props it lists for them. `Stack`, `Card`, `Heading`, `Text` and `Button` come from `@getcollabase/app-sdk`; every other element comes from `@getcollabase/collakit` (`npm install @getcollabase/collakit`). No `className`, no `style`, no stylesheet, no free HTML. Catalog: https://collabase.ch/docs/developer/collakit-elements
- A page never calls a server. It calls a server function with `invoke`, and the function reaches the platform through `ctx`.
- Open every platform reply with `unwrap`. Catch `AppCallError` only where you can answer better.
- Ask for the least permission that works. Declare in `permissions` exactly the API areas, capabilities and hosts the code uses, at the lowest level. No area allows `admin`.
- Never write a key, token or password into a file, a log line or a page. Settings of format `secret` stay in server functions.
- Never use `eval`, `new Function` or any other way to run code from a string.
- Do not use `any` and do not cast with `as` to silence the compiler. Parse unknown input with a schema or narrow it with a type guard.
- Keep functions inside their limits: 10 seconds, 128 MB, 256 KB of arguments, 64 KB per stored document.
- Texts of the manifest are keys in `i18n/en.json` (flat or nested JSON, both valid; `de`, `fr`, `it` optional). Text inside a page is a plain string; for another language return it from a server function that reads `ctx.locale`.
- An `icon` in the manifest is a CollaKit icon name in PascalCase (`Home`, `ListChecks`, `BarChart3`, `FileText`). A lowercase or unknown name shows the link icon.
- Comments say why, not what. Few, short, English.

## Documentation

- Overview: https://collabase.ch/docs/developer/apps/overview
- Manifest and permissions: https://collabase.ch/docs/developer/apps/manifest
- Server functions: https://collabase.ch/docs/developer/apps/server-functions
- Data and settings: https://collabase.ch/docs/developer/apps/data-and-settings
- Build, package and logs: https://collabase.ch/docs/developer/apps/build-and-package
- Elements: https://collabase.ch/docs/developer/collakit-elements

## Work in this order

- Plan a new app or a larger change before you write code: questions, a short PRD, a design, a test list and a plan in `docs/plans/<slug>/`, with the approval of the owner as a dated line in `status.md`. Never write an approval yourself. See the skill `collabase-app-workflow`.
- Fix a defect with a verified cause, a search for the same mistake and a regression test. See the same skill.
- Hold all code to the skill `collabase-app-rules`: types, errors, security, permissions, tests, texts, accessibility, comments and file size. Agents without skills or slash commands read the files `skills/collabase-app-workflow/SKILL.md` and `skills/collabase-app-rules/SKILL.md` of the AgentKit (https://github.com/Collabase/agentKit) and follow them by hand; the commands add nothing the files do not say.

The first sign-in of the dev instance forces a new password; a dev instance asks for no second factor. The image is amd64 only: on Apple Silicon use `DOCKER_DEFAULT_PLATFORM=linux/amd64`, and expect that the sandbox does not start, so server functions do not run.

Claude Code users: the plugin `collabase-apps` adds skills for these topics, the commands `/collabase:new-app`, `/collabase:check`, `/collabase:plan`, `/collabase:change` and `/collabase:fix`, and the agent `collabase-app-reviewer`.
