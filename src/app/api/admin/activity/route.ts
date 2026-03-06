import { NextRequest, NextResponse } from "next/server";
import { getActivityLog } from "@/lib/db";

export async function GET(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const clientId = request.nextUrl.searchParams.get("clientId") || undefined;
    const type = request.nextUrl.searchParams.get("type") || undefined;
    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "50");
    const offset = parseInt(request.nextUrl.searchParams.get("offset") || "0");

    const { entries, total } = await getActivityLog({ clientId, type, limit, offset });
    return NextResponse.json({ entries, total, limit, offset });
  } catch (error) {
    console.error("Activity API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
