# {{name}}

A Collabase app. Everything the platform needs comes from the code.

| Command             | What it does                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Starts a local Collabase instance with sample data, installs the app and reloads on every change. Needs Docker. |
| `npm run typecheck` | Checks the types against the SDK.                                                                               |
| `npm run build`     | Builds the app and writes `dist/manifest.json`; fails with file and reason when a rule is broken.               |
| `npm run package`   | Builds and writes the upload package `dist/<slug>-<version>.zip` with the rules of the upload.                  |
| `npm run logs`      | Shows the log of the installed app. Needs `COLLABASE_API_KEY`.                                                  |

Where things live:

- `package.json`, field `collabase`: the app id, the vendor and the permissions the app asks for.
- `src/pages/<key>.tsx`: one file per page; `definePage` names the key.
- `src/panels/<location>/<key>.json` and `.tsx`: a panel on a page, project, registry object or space; the JSON names the title and icon, `definePanel` draws it.
- `src/menu-items/<location>/<key>.json`: an entry in the menu of an object; its target is a server function, a page or a panel.
- `src/query-functions/<key>.json`, `src/report-types/<key>.json`, `src/export-formats/<key>.json`: a query function, a project report and an export format; `defineQueryFunction`, `defineReportType` and `defineExportFormat` write their code.
- `src/server.ts`: server functions, one `defineServerFunction` per exported name.
- `src/settings/global.json` and `src/collections.json`: the settings schema and the collections.
- `i18n/en.json`: the texts. English is required.

Server functions reach platform data through `ctx.platform` and the API through `ctx.api`. An API area must be listed
under `permissions.reads` or `permissions.writes` before the code calls it, or the build stops.
