import { NextResponse } from "next/server";
import { getFrogConversations, createFrogConversation } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conversations = await getFrogConversations();
  return NextResponse.json({ conversations });
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conversation = await createFrogConversation();
  return NextResponse.json({ conversation });
}
