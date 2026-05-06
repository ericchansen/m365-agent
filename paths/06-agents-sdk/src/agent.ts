import { ActivityHandler, type TurnContext } from "@microsoft/agents-hosting";

export class HelloAgent extends ActivityHandler {
  protected override async onMessageActivity(
    context: TurnContext,
  ): Promise<void> {
    await context.sendActivity(
      "Hello from M365 Agents SDK! 👋 This proves the custom engine agent path works.",
    );
  }
}
