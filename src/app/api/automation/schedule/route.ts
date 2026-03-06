import { NextResponse } from "next/server";
import { getAutomationSchedule, updateAutomationSchedule } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const schedule = await getAutomationSchedule();
  return NextResponse.json({ schedule });
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  if (password !== (process.env.ADMIN_PASSWORD || "leadforge-admin-2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const schedule = await updateAutomationSchedule(body);
  return NextResponse.json({ schedule });
}
