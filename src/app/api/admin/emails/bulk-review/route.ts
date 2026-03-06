import { NextRequest, NextResponse } from "next/server";
import { bulkUpdateEmailQueue, addActivity } from "@/lib/db";

export async function POST(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { ids, action } = await request.json();
    if (!Array.isArray(ids) || ids.length === 0 || !["approve", "reject"].includes(action)) {
      return NextResponse.json(
        { error: "ids (array) and action (approve|reject) required" },
        { status: 400 }
      );
    }

    const newStatus = action === "approve" ? "approved" : "rejected";
    const now = new Date().toISOString();

    // Single read/write cycle for all items
    const results = await bulkUpdateEmailQueue(ids, {
      status: newStatus,
      reviewedAt: now,
    });

    await addActivity({
      type: action === "approve" ? "email_approved" : "email_rejected",
      clientId: null,
      message: `Bulk ${newStatus}: ${results.length} emails`,
      metadata: { count: results.length, ids },
    });

    return NextResponse.json({ updated: results.length, results });
  } catch (error) {
    console.error("Bulk review API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
