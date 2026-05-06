# Path 06 - M365 Agents SDK custom engine agent

This path is the smallest possible custom engine agent built with the Microsoft 365 Agents SDK for Node.js/TypeScript. It runs an Express endpoint on `/api/messages` and replies to every message with:

> Hello from M365 Agents SDK! 👋 This proves the custom engine agent path works.

## Prerequisites

- Node.js 20+
- An Azure subscription for hosting (App Service or similar)
- A Microsoft 365 Copilot license
- Sideloading enabled for Teams / Microsoft 365 app uploads
- A Microsoft Entra app registration / Azure Bot identity for the bot

## Notes on SDK package names

This sample uses the currently published packages `@microsoft/agents-hosting` and `@microsoft/agents-hosting-express` because `@microsoft/agents-core` does not appear to be published on npm. If your environment uses a different preview package name, update `package.json` and the imports in `src/*.ts` accordingly.

## Build locally

```bash
npm install && npm run build
```

Run the compiled app:

```bash
npm start
```

The server listens on port `3978` by default.

## Deploy

1. Deploy the Node.js app to Azure App Service or another HTTPS-capable host.
2. Create or reuse a Microsoft Entra app / Azure Bot registration for the endpoint.
3. Configure the bot messaging endpoint to `https://<your-host>/api/messages`.
4. Update `appPackage/manifest.json`:
   - Replace `${{APP_ID}}` with your Teams app ID.
   - Replace `${{BOT_ID}}` with your bot / Entra app ID.
5. Add the required Teams app icons (`color.png` and `outline.png`) to `appPackage/` before packaging.
6. Zip the contents of `appPackage/` and sideload the app into Teams or Microsoft 365 Copilot.

## Files

- `src/agent.ts` - minimal `HelloAgent`
- `src/index.ts` - Express host + Agents SDK adapter
- `appPackage/manifest.json` - Teams / Copilot app manifest for a custom engine agent
