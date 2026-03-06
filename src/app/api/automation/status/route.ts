import { NextResponse } from "next/server";
import { getAutomationRuns, getAutomationSchedule } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const runs = await getAutomationRuns(20);
  const schedule = await getAutomationSchedule();

  return NextResponse.json({
    schedule,
    recentRuns: runs,
    apiKeys: {
      anthropic: !!process.env.ANTHROPIC_API_KEY,
      apollo: !!process.env.APOLLO_API_KEY,
      instantly: !!process.env.INSTANTLY_API_KEY,
    },
  });
}
