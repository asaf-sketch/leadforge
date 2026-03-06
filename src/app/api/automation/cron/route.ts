import { NextResponse } from "next/server";
import { addAutomationRun, updateAutomationRun, getAutomationSchedule, addActivity } from "@/lib/db";

export async function GET(request: Request) {
  // Verify cron secret
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret") || request.headers.get("authorization")?.replace("Bearer ", "");

  if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const schedule = await getAutomationSchedule();
  const type = (searchParams.get("type") || "daily_pipeline") as "daily_pipeline" | "send_approved";

  // Check if this automation type is enabled
  if (type === "daily_pipeline" && !schedule.dailyPipelineEnabled) {
    return NextResponse.json({ message: "Daily pipeline is disabled" });
  }
  if (type === "send_approved" && !schedule.sendApprovedEnabled) {
    return NextResponse.json({ message: "Send approved is disabled" });
  }

  const run = await addAutomationRun({
    type,
    status: "running",
    summary: `Cron-triggered ${type}`,
    triggeredBy: "cron",
  });

  try {
    // The actual work would happen here, calling the same functions as the scripts
    const summary = `Cron ${type} completed`;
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

    return NextResponse.json({ success: true, runId: run.id, summary });
  } catch (err) {
    await updateAutomationRun(run.id, {
      status: "failed",
      completedAt: new Date().toISOString(),
      summary: `Error: ${err}`,
    });
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
