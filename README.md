# telcoin-builder-wao
Independent Telcoin builder companion powered by the Wise Autonomous Organization (WAO) framework: cited knowledge, project workspaces, human-guided AI collaboration, and approval-gated developer tools. Not affiliated with Telcoin.

## Local functional MVP

The existing brief generator and browser team board are preserved. Open `/workspace` for authenticated, persistent project and collaboration workflows. Agent execution and MCP adapters are clearly labeled local mocks. Financial operations and deployment are disabled.

Run with Node 22 from the parent workspace using `npm run local:setup`, `npm run local:build`, and `npm run local:start`. The shared workflow engine is in `../packages/wao-core`; it must accompany this project. See `../LOCAL_MVP.md` for architecture, access, test commands and limitations.

### Standalone Mac installation

The private standalone distribution includes the WAO workflow engine and CLI discovery modules in `packages/wao-core` and `packages/wao-cli`. From the extracted project directory, run the following commands with Node 22.

```sh
npm ci
npm test
npm start
```

Open [the local workspace](http://127.0.0.1:3101/workspace). The server creates its database and audit key in `.data/` on first use. A Git checkout also works when the shared modules are installed in the parent workspace's `packages/` directory.
