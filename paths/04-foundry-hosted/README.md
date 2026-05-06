# 04-foundry-hosted

This path is the **pro-code** path for a minimal Microsoft Foundry Hosted Agents hello-world:

**build locally → containerize → deploy to Foundry → publish to M365 Copilot**

It is intentionally tiny so we can prove the end-to-end path works before layering in the real agent SDK, auth, tools, and Copilot-specific behaviors.

## Prerequisites

- Python 3.12+
- Docker
- Azure subscription
- Microsoft Foundry project
- Azure Developer CLI (`azd`)

## Files in this scaffold

- `src/agent.py` - minimal FastAPI app with `POST /api/messages`
- `requirements.txt` - minimal Python dependencies
- `Dockerfile` - container build for deployment
- `azure.yaml` - Azure Developer CLI service manifest

## Run locally

```powershell
pip install -r requirements.txt
python src/agent.py
```

Then test the endpoint:

```powershell
curl -X POST http://localhost:8080/api/messages
```

## Build the Docker image

```powershell
docker build -t foundry-hosted-hello .
```

Optional local container test:

```powershell
docker run --rm -p 8080:8080 foundry-hosted-hello
```

## Deploy with Azure Developer CLI

From this folder:

```powershell
azd deploy
```

## Publish to M365 Copilot

After the hosted agent is deployed and validated, publish it to M365 Copilot from the Foundry portal.

## ⚠️ Important note

The exact Foundry Hosted Agents SDK, request protocol, infrastructure expectations, and deployment/publishing flow may evolve. This scaffold is deliberately minimal and will be updated once we verify the current end-to-end contract for Foundry Hosted Agents and M365 Copilot.
