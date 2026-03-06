import { NextResponse } from "next/server";
import { runFrogAgent } from "@/lib/frog/agent";
import { getFrogConversation, addFrogMessage, createFrogConversation } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const password = searchParams.get("password");
    if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { message, conversationId } = body as { message: string; conversationId?: string };

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Get or create conversation
    let convId = conversationId;
    if (!convId) {
      const conv = await createFrogConversation();
      convId = conv.id;
    }

    const conv = await getFrogConversation(convId);
    if (!conv) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }

    // Save user message
    await addFrogMessage(convId, { role: "user", content: message });

    // Build conversation history for the agent
    const history = [
      ...conv.messages.map((m) => ({ role: m.role, content: m.content })),
      { role: "user" as const, content: message },
    ];

    // Run Frog agent
    const response = await runFrogAgent(history);

    // Save assistant message
    const assistantMsg = await addFrogMessage(convId, {
      role: "assistant",
      content: response.content,
      toolCalls: response.toolCalls.length > 0 ? response.toolCalls : undefined,
    });

    return NextResponse.json({
      conversationId: convId,
      message: assistantMsg,
      toolCalls: response.toolCalls,
    });
  } catch (err) {
    console.error("Frog chat error:", err);
    return NextResponse.json(
      { error: "Frog encountered an error", details: String(err) },
      { status: 500 }
    );
  }
}
