import os

from fastapi import FastAPI, Request
import uvicorn

app = FastAPI(title="foundry-hosted-hello")

HELLO_MESSAGE = (
    "Hello from Foundry Hosted Agents! 👋 This proves the code → Docker → Foundry → M365 path works."
)


@app.get("/")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/messages")
async def messages(_: Request) -> dict[str, str]:
    # NOTE: The exact SDK/protocol for Foundry Hosted Agents may need updating
    # once we verify the production API contract.
    return {"message": HELLO_MESSAGE}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", "8080")))
