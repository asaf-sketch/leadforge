import { NextRequest, NextResponse } from "next/server";
import { getClients, getLeads, getCampaigns, getEmailQueue, getActivityLog } from "@/lib/db";

export async function GET(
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

    const leads = await getLeads(id);
    const campaigns = await getCampaigns(id);
    const emails = await getEmailQueue({ clientId: id });
    const { entries: activity } = await getActivityLog({ clientId: id, limit: 50 });

    return NextResponse.json({ client, leads, campaigns, emails, activity });
  } catch (error) {
    console.error("Client detail API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
