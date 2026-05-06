# Path 07 - Minimal MCP Server

This path shows the smallest useful MCP server you can host over HTTP for Copilot Studio.

MCP (Model Context Protocol) is a standard way for AI clients to discover and call tools exposed by a server.

## What is included

- A minimal TypeScript MCP server
- One tool named `hello`
- StreamableHTTP transport mounted at `/mcp`
- A simple `/health` endpoint

## Prerequisites

- Node.js 20+
- npm
- Access to Copilot Studio

## Run locally

```bash
npm install
npm run build
npm start
```

The server starts on `http://localhost:3001`.

## Test locally

You can test this server with any MCP client that supports StreamableHTTP, such as VS Code or another MCP-capable client.

Quick checks:

1. Open `http://localhost:3001/health`
2. Point an MCP client at `http://localhost:3001/mcp`
3. Invoke the `hello` tool with an optional `name` argument

Expected output:

```text
Hello from MCP Server! 👋 This proves the MCP → Copilot Studio → M365 path works. You said: YourName
```

## Register in Copilot Studio

1. Open your Copilot Studio agent
2. Add an action
3. Choose **MCP server**
4. Set the server URL to `https://your-server/mcp`
5. Save and test the `hello` tool

## Notes

This sample uses the `@modelcontextprotocol/sdk` package and the `StreamableHTTPServerTransport` import from `@modelcontextprotocol/sdk/server/streamableHttp.js`.

If you are using the newer split-package SDK layout, the equivalent transport may be exposed as `NodeStreamableHTTPServerTransport` from `@modelcontextprotocol/node`, with server types coming from `@modelcontextprotocol/server`.
