import express, { type NextFunction, type Request, type Response } from "express";
import {
  CloudAdapter,
  authorizeJWT,
  loadAuthConfigFromEnv,
} from "@microsoft/agents-hosting";
import { HelloAgent } from "./agent.js";

const port = Number(process.env.PORT ?? 3978);
const authConfig = loadAuthConfigFromEnv();
const adapter = new CloudAdapter(authConfig);
const agent = new HelloAgent();
const app = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.status(200).send("Hello Agent (Agents SDK) is running.");
});

app.post(
  "/api/messages",
  authorizeJWT(authConfig),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await adapter.process(req, res, async (context) => {
        await agent.run(context);
      });
    } catch (error) {
      next(error);
    }
  },
);

app.use(
  (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error("Failed to process activity", error);
    if (!res.headersSent) {
      res.status(500).send("Agent error");
    }
  },
);

app.listen(port, () => {
  console.log(`Hello Agent listening on http://localhost:${port}`);
});
