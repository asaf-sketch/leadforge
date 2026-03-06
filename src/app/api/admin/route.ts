import { NextRequest, NextResponse } from "next/server";
import { getClients, getLeads, getCampaigns, getSettings, getEmailQueue, getActivityLog, getMetaOutreach, getCompanyGoals } from "@/lib/db";

export async function GET(request: NextRequest) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";

  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const clients = await getClients();
    const leads = await getLeads();
    const campaigns = await getCampaigns();
    const settings = await getSettings();
    const emailQueue = await getEmailQueue();
    const { entries: activityLog } = await getActivityLog({ limit: 50 });
    const metaOutreach = await getMetaOutreach();
    const companyGoals = await getCompanyGoals();

    const activeClients = clients.filter((c) => c.status === "active");
    const totalEmails = clients.reduce((sum, c) => sum + (c.emailsSent || 0), 0);
    const totalLeads = leads.length;
    const pendingEmails = emailQueue.filter((e) => e.status === "pending").length;

    const stats = {
      totalClients: clients.length,
      activeClients: activeClients.length,
      mrr: activeClients.length * 499,
      totalLeads,
      totalEmails,
      totalCampaigns: campaigns.length,
      pendingEmails,
    };

    return NextResponse.json({ clients, stats, leads, campaigns, settings, emailQueue, activityLog, metaOutreach, companyGoals });
  } catch (error) {
    console.error("Admin API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
