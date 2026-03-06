import { NextRequest, NextResponse } from "next/server";
import { getClients, updateClient, addActivity } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const clients = await getClients();
    const client = clients.find((c) => c.id === id);
    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    // Toggle: active ↔ paused, waitlisted → active
    let newStatus: "active" | "paused";
    if (client.status === "active") {
      newStatus = "paused";
    } else if (client.status === "paused" || client.status === "waitlisted") {
      newStatus = "active";
    } else {
      return NextResponse.json(
        { error: `Cannot toggle client with status "${client.status}"` },
        { status: 400 }
      );
    }

    const updated = await updateClient(id, { status: newStatus });

    await addActivity({
      type: newStatus === "paused" ? "client_paused" : "client_resumed",
      clientId: id,
      message: `${client.businessName} ${newStatus === "paused" ? "paused" : "activated"}`,
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Pause API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
