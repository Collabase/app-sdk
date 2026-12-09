@AGENTS.md

## Claude Code

This project suggests the plugin `collabase-apps` from the marketplace `collabase`. Claude Code asks you to install it when you trust the folder. To install it by hand:

```text
/plugin marketplace add Collabase/agentKit
/plugin install collabase-apps@collabase
```

The plugin brings the skills `collabase-app-builder`, `collakit-ui`, `collabase-app-sdk`, `collabase-api`, `collabase-app-workflow` and `collabase-app-rules`, the commands `/collabase:new-app`, `/collabase:check`, `/collabase:plan`, `/collabase:change` and `/collabase:fix` and the agent `collabase-app-reviewer`. Use `/collabase:plan` before a larger feature, `/collabase:fix` for a defect, `/collabase:check` before every upload, and the agent after larger changes.
