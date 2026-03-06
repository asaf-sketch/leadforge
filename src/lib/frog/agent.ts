import Anthropic from "@anthropic-ai/sdk";
import { FROG_SYSTEM_PROMPT } from "./system-prompt";
import { FROG_TOOLS } from "./tools";
import { handleToolCall } from "./tool-handlers";
import type { FrogToolCall } from "../db";

const MODEL = "claude-sonnet-4-5-20250514";
const MAX_TOOL_ITERATIONS = 10;

function getClient(): Anthropic {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("Missing ANTHROPIC_API_KEY");
  }
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

export interface FrogResponse {
  content: string;
  toolCalls: FrogToolCall[];
}

export async function runFrogAgent(
  conversationHistory: { role: "user" | "assistant"; content: string }[]
): Promise<FrogResponse> {
  const client = getClient();
  const toolCalls: FrogToolCall[] = [];

  // Build messages for Claude
  const messages: Anthropic.Messages.MessageParam[] = conversationHistory.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  let iterations = 0;

  while (iterations < MAX_TOOL_ITERATIONS) {
    iterations++;

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: FROG_SYSTEM_PROMPT,
      tools: FROG_TOOLS,
      messages,
    });

    // Check if there are tool uses in the response
    const toolUseBlocks = response.content.filter(
      (block): block is Anthropic.Messages.ToolUseBlock => block.type === "tool_use"
    );
    const textBlocks = response.content.filter(
      (block): block is Anthropic.Messages.TextBlock => block.type === "text"
    );

    // If no tool use, we're done — return the text
    if (toolUseBlocks.length === 0 || response.stop_reason === "end_turn") {
      const finalText = textBlocks.map((b) => b.text).join("\n");

      // If we have text, return it. Otherwise construct from tool results.
      if (finalText) {
        return { content: finalText, toolCalls };
      }

      // Edge case: only tool use with end_turn
      if (toolUseBlocks.length > 0) {
        // Process the last batch of tools and get a final response
        const assistantContent: Anthropic.Messages.ContentBlockParam[] = response.content.map((block) => {
          if (block.type === "tool_use") {
            return { type: "tool_use" as const, id: block.id, name: block.name, input: block.input as Record<string, unknown> };
          }
          return { type: "text" as const, text: (block as Anthropic.Messages.TextBlock).text };
        });

        messages.push({ role: "assistant", content: assistantContent });

        const toolResults: Anthropic.Messages.ToolResultBlockParam[] = [];
        for (const tool of toolUseBlocks) {
          const result = await handleToolCall(tool.name, tool.input as Record<string, unknown>);
          toolCalls.push({ toolName: tool.name, input: tool.input as Record<string, unknown>, result });
          toolResults.push({ type: "tool_result", tool_use_id: tool.id, content: result });
        }

        messages.push({ role: "user", content: toolResults });
        continue;
      }

      return { content: "I processed your request but have no additional response.", toolCalls };
    }

    // Process tool calls
    const assistantContent: Anthropic.Messages.ContentBlockParam[] = response.content.map((block) => {
      if (block.type === "tool_use") {
        return { type: "tool_use" as const, id: block.id, name: block.name, input: block.input as Record<string, unknown> };
      }
      return { type: "text" as const, text: (block as Anthropic.Messages.TextBlock).text };
    });

    messages.push({ role: "assistant", content: assistantContent });

    // Execute all tool calls
    const toolResults: Anthropic.Messages.ToolResultBlockParam[] = [];
    for (const tool of toolUseBlocks) {
      const result = await handleToolCall(tool.name, tool.input as Record<string, unknown>);
      toolCalls.push({ toolName: tool.name, input: tool.input as Record<string, unknown>, result });
      toolResults.push({ type: "tool_result", tool_use_id: tool.id, content: result });
    }

    messages.push({ role: "user", content: toolResults });

    // If stop_reason is "tool_use", continue the loop to let Claude process results
    if (response.stop_reason !== "tool_use") {
      // Combine any text we got
      const text = textBlocks.map((b) => b.text).join("\n");
      return { content: text || "Done.", toolCalls };
    }
  }

  // Max iterations reached
  return {
    content: "I've reached the maximum number of operations for this request. Here's what I did so far — please ask me to continue if needed.",
    toolCalls,
  };
}
