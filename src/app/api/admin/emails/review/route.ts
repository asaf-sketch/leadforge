import { NextRequest, NextResponse } from "next/server";
import { updateEmailQueueItem, addActivity, getEmailQueue } from "@/lib/db";

export async function POST(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, action } = await request.json();
    if (!id || !["approve", "reject"].includes(action)) {
      return NextResponse.json(
        { error: "id and action (approve|reject) required" },
        { status: 400 }
      );
    }

    const newStatus = action === "approve" ? "approved" : "rejected";
    const updated = await updateEmailQueueItem(id, {
      status: newStatus,
      reviewedAt: new Date().toISOString(),
    });

    if (!updated) {
      return NextResponse.json({ error: "Email not found" }, { status: 404 });
    }

    // Find queue item to get client info
    const queue = await getEmailQueue();
    const item = queue.find((e) => e.id === id);

    await addActivity({
      type: action === "approve" ? "email_approved" : "email_rejected",
      clientId: updated.clientId,
      message: `Email to ${updated.leadName} (${updated.leadCompany}) ${newStatus}`,
      metadata: { emailQueueId: id, leadEmail: item?.leadEmail },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Email review API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
