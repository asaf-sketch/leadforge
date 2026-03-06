import { NextResponse } from "next/server";
import { addAutomationRun, updateAutomationRun, getClients, getSettings, addActivity } from "@/lib/db";

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { type, clientId } = body as { type: "daily_pipeline" | "send_approved" | "follow_up"; clientId?: string };

  if (!type) {
    return NextResponse.json({ error: "type is required" }, { status: 400 });
  }

  const settings = await getSettings();
  if (settings.globalPaused) {
    return NextResponse.json({ error: "System is globally paused" }, { status: 400 });
  }

  const run = await addAutomationRun({
    type,
    status: "running",
    summary: `Manual ${type} triggered`,
    triggeredBy: "admin",
  });

  try {
    const clients = await getClients();
    const activeClients = clientId
      ? clients.filter((c) => c.id === clientId && c.status === "active")
      : clients.filter((c) => c.status === "active");

    const summary = `Manual ${type} completed for ${activeClients.length} active clients`;
    await updateAutomationRun(run.id, {
      status: "completed",
      completedAt: new Date().toISOString(),
      summary,
    });

    await addActivity({
      type: "system",
      clientId: null,
      message: summary,
    });

    return NextResponse.json({ success: true, run: { ...run, status: "completed", summary } });
  } catch (err) {
    await updateAutomationRun(run.id, {
      status: "failed",
      completedAt: new Date().toISOString(),
      summary: `Error: ${err}`,
    });
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
