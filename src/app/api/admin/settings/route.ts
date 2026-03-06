import { NextRequest, NextResponse } from "next/server";
import { getSettings, updateSettings, addActivity } from "@/lib/db";

export async function GET(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await getSettings();
  return NextResponse.json(settings);
}

export async function POST(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const updates: Record<string, unknown> = {};
    if (typeof body.maxClients === "number") updates.maxClients = body.maxClients;
    if (typeof body.autoApproveEmails === "boolean") updates.autoApproveEmails = body.autoApproveEmails;
    if (typeof body.dailyEmailLimitPerClient === "number") updates.dailyEmailLimitPerClient = body.dailyEmailLimitPerClient;
    if (typeof body.globalPaused === "boolean") updates.globalPaused = body.globalPaused;

    const settings = await updateSettings(updates);

    await addActivity({
      type: "settings_changed",
      clientId: null,
      message: `Settings updated: ${Object.keys(updates).join(", ")}`,
      metadata: updates,
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Settings API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
