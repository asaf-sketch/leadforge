import {
  readDB,
  getClients,
  getLeads,
  getEmailQueue,
  getActivityLog,
  getSettings,
  updateSettings,
  updateClient,
  bulkUpdateEmailQueue,
  addEmailToQueue,
  addActivity,
  getAutomationRuns,
  getAutomationSchedule,
  updateAutomationSchedule,
  addAutomationRun,
  updateAutomationRun,
} from "../db";
import { generateEmail } from "../claude";
import { runSafeguardCheck } from "../safeguards";
import { searchProspects } from "../prospect-provider";
import type { Client, Lead } from "../db";

// ─── Tool Handler Map ──────────────────────────────────────────────────────────

export async function handleToolCall(
  toolName: string,
  input: Record<string, unknown>
): Promise<string> {
  try {
    const handler = HANDLERS[toolName];
    if (!handler) return JSON.stringify({ error: `Unknown tool: ${toolName}` });
    const result = await handler(input);
    return typeof result === "string" ? result : JSON.stringify(result);
  } catch (err) {
    return JSON.stringify({ error: String(err) });
  }
}

const HANDLERS: Record<string, (input: Record<string, unknown>) => Promise<unknown>> = {
  get_dashboard_stats: async () => {
    const db = await readDB();
    const activeClients = db.clients.filter((c) => c.status === "active");
    return {
      totalClients: db.clients.length,
      activeClients: activeClients.length,
      mrr: activeClients.length * 499,
      totalLeads: db.leads.length,
      totalEmailsSent: db.emailQueue.filter((e) => e.status === "sent").length,
      pendingEmails: db.emailQueue.filter((e) => e.status === "pending").length,
      approvedEmails: db.emailQueue.filter((e) => e.status === "approved").length,
      totalCampaigns: db.campaigns.length,
      clientsByStatus: {
        onboarding: db.clients.filter((c) => c.status === "onboarding").length,
        active: activeClients.length,
        paused: db.clients.filter((c) => c.status === "paused").length,
        cancelled: db.clients.filter((c) => c.status === "cancelled").length,
        waitlisted: db.clients.filter((c) => c.status === "waitlisted").length,
      },
    };
  },

  list_clients: async (input) => {
    const clients = await getClients();
    const status = input.status as string | undefined;
    const filtered = status ? clients.filter((c) => c.status === status) : clients;
    return filtered.map((c) => ({
      id: c.id,
      businessName: c.businessName,
      email: c.email,
      industry: c.industry,
      targetIndustry: c.targetIndustry,
      targetLocation: c.targetLocation,
      status: c.status,
      leadsGenerated: c.leadsGenerated,
      emailsSent: c.emailsSent,
      createdAt: c.createdAt,
    }));
  },

  get_client_detail: async (input) => {
    const clientId = input.client_id as string;
    const clients = await getClients();
    const client = clients.find((c) => c.id === clientId);
    if (!client) return { error: "Client not found" };

    const leads = await getLeads(clientId);
    const emails = await getEmailQueue({ clientId });
    const { entries: activity } = await getActivityLog({ clientId, limit: 10 });

    return {
      client,
      leads: leads.slice(0, 50),
      leadsTotal: leads.length,
      emails: emails.slice(0, 50),
      emailsTotal: emails.length,
      emailsByStatus: {
        pending: emails.filter((e) => e.status === "pending").length,
        approved: emails.filter((e) => e.status === "approved").length,
        rejected: emails.filter((e) => e.status === "rejected").length,
        sent: emails.filter((e) => e.status === "sent").length,
      },
      recentActivity: activity,
    };
  },

  list_email_queue: async (input) => {
    const options: { clientId?: string; status?: string } = {};
    if (input.status) options.status = input.status as string;
    if (input.client_id) options.clientId = input.client_id as string;
    const emails = await getEmailQueue(options);
    return {
      count: emails.length,
      emails: emails.slice(0, 50).map((e) => ({
        id: e.id,
        clientId: e.clientId,
        leadName: e.leadName,
        leadEmail: e.leadEmail,
        leadCompany: e.leadCompany,
        subject: e.subject,
        status: e.status,
        sequenceStep: e.sequenceStep,
        createdAt: e.createdAt,
      })),
    };
  },

  get_activity_log: async (input) => {
    const result = await getActivityLog({
      limit: (input.limit as number) || 20,
      clientId: input.client_id as string | undefined,
      type: input.type as string | undefined,
    });
    return { total: result.total, entries: result.entries };
  },

  get_settings: async () => {
    const settings = await getSettings();
    return {
      ...settings,
      apiKeysConfigured: {
        anthropic: !!process.env.ANTHROPIC_API_KEY,
        apollo: !!process.env.APOLLO_API_KEY,
        instantly: !!process.env.INSTANTLY_API_KEY,
      },
    };
  },

  run_health_check: async () => {
    const report = await runSafeguardCheck();
    return {
      timestamp: report.timestamp,
      healthScores: report.healthScores,
      alerts: report.alerts,
      actionsPerformed: report.actionsPerformed,
      providers: report.providersStatus,
    };
  },

  get_automation_status: async () => {
    const runs = await getAutomationRuns(10);
    const schedule = await getAutomationSchedule();
    return { schedule, recentRuns: runs };
  },

  // ─── Write Tools ────────────────────────────────────────────────────────────

  update_settings: async (input) => {
    const updates: Record<string, unknown> = {};
    if (input.maxClients !== undefined) updates.maxClients = input.maxClients;
    if (input.autoApproveEmails !== undefined) updates.autoApproveEmails = input.autoApproveEmails;
    if (input.dailyEmailLimitPerClient !== undefined) updates.dailyEmailLimitPerClient = input.dailyEmailLimitPerClient;
    if (input.globalPaused !== undefined) updates.globalPaused = input.globalPaused;
    if (input.followUpEnabled !== undefined) updates.followUpEnabled = input.followUpEnabled;
    if (input.followUpDelays !== undefined) updates.followUpDelays = input.followUpDelays;

    const settings = await updateSettings(updates);
    await addActivity({
      type: "settings_changed",
      clientId: null,
      message: `Frog updated settings: ${Object.keys(updates).join(", ")}`,
      metadata: updates,
    });
    return { success: true, settings };
  },

  pause_resume_client: async (input) => {
    const clientId = input.client_id as string;
    const action = input.action as "pause" | "resume";
    const newStatus = action === "pause" ? "paused" : "active";

    const client = await updateClient(clientId, { status: newStatus as Client["status"] });
    if (!client) return { error: "Client not found" };

    await addActivity({
      type: action === "pause" ? "client_paused" : "client_resumed",
      clientId,
      message: `Frog ${action}d client: ${client.businessName}`,
    });
    return { success: true, client: { id: client.id, businessName: client.businessName, status: client.status } };
  },

  review_emails: async (input) => {
    const action = input.action as "approve" | "reject";
    let emailIds = input.email_ids as string[] | undefined;
    const clientId = input.client_id as string | undefined;

    // If no specific IDs, get all pending (optionally filtered by client)
    if (!emailIds || emailIds.length === 0) {
      const pending = await getEmailQueue({ status: "pending", clientId });
      emailIds = pending.map((e) => e.id);
    }

    if (emailIds.length === 0) {
      return { success: true, message: "No pending emails to review", count: 0 };
    }

    const newStatus = action === "approve" ? "approved" : "rejected";
    const updated = await bulkUpdateEmailQueue(emailIds, {
      status: newStatus as "approved" | "rejected",
      reviewedAt: new Date().toISOString(),
    });

    await addActivity({
      type: action === "approve" ? "email_approved" : "email_rejected",
      clientId: clientId || null,
      message: `Frog ${action}d ${updated.length} emails`,
      metadata: { count: updated.length, action },
    });

    return { success: true, count: updated.length, action };
  },

  // ─── External API Tools ─────────────────────────────────────────────────────

  find_leads: async (input) => {
    const clientId = input.client_id as string | undefined;
    let industry = input.industry as string | undefined;
    let location = input.location as string | undefined;
    let jobTitles = input.job_titles as string[] | undefined;
    const limit = (input.limit as number) || 10;

    // If client_id provided, use their ICP
    if (clientId) {
      const clients = await getClients();
      const client = clients.find((c) => c.id === clientId);
      if (!client) return { error: "Client not found" };
      if (!industry) industry = client.targetIndustry;
      if (!location) location = client.targetLocation;
      if (!jobTitles) jobTitles = client.targetJobTitles;
    }

    if (!industry || !location) {
      return { error: "Need industry and location (provide client_id or specify directly)" };
    }

    if (!process.env.APOLLO_API_KEY) {
      return {
        error: "APOLLO_API_KEY not configured. Cannot search for real leads. The lead search feature requires an Apollo.io API key.",
        suggestion: "Set APOLLO_API_KEY in environment variables to enable lead search.",
      };
    }

    try {
      const prospects = await searchProspects({
        industry,
        location,
        companySize: "",
        jobTitles: jobTitles || [],
        limit,
      });
      return { count: prospects.length, prospects };
    } catch (err) {
      return { error: `Lead search failed: ${err}` };
    }
  },

  generate_email: async (input) => {
    const leadId = input.lead_id as string;
    const clientId = input.client_id as string;
    const sequenceStep = (input.sequence_step as number) || 1;

    const clients = await getClients();
    const client = clients.find((c) => c.id === clientId);
    if (!client) return { error: "Client not found" };

    const leads = await getLeads(clientId);
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return { error: "Lead not found" };

    // Get original subject for follow-ups
    let originalSubject: string | undefined;
    if (sequenceStep > 1) {
      const emails = await getEmailQueue({ clientId });
      const orig = emails.find((e) => e.leadEmail === lead.email && e.sequenceStep === 1);
      originalSubject = orig?.subject;
    }

    const email = await generateEmail({
      recipientName: lead.name.split(" ")[0],
      recipientCompany: lead.company,
      recipientJobTitle: lead.jobTitle,
      recipientIndustry: client.targetIndustry,
      senderBusinessName: client.businessName,
      senderOffer: client.offer,
      context: `Location: ${client.targetLocation}. Website: ${client.website || "N/A"}.`,
      sequenceStep,
      originalSubject,
    });

    // Add to queue
    const queued = await addEmailToQueue({
      clientId,
      leadEmail: lead.email,
      leadName: lead.name,
      leadCompany: lead.company,
      leadJobTitle: lead.jobTitle,
      subject: email.subject,
      body: email.body,
      status: "pending",
      sequenceStep,
    });

    await addActivity({
      type: "email_generated",
      clientId,
      message: `Frog generated email for ${lead.name} (${lead.company}) - step ${sequenceStep}`,
    });

    return {
      success: true,
      email: { id: queued.id, subject: email.subject, body: email.body, sequenceStep },
    };
  },

  send_approved_emails: async () => {
    if (!process.env.INSTANTLY_API_KEY) {
      return {
        error: "INSTANTLY_API_KEY not configured. Cannot send emails.",
        suggestion: "Set INSTANTLY_API_KEY in environment variables to enable email sending.",
        pendingApproved: (await getEmailQueue({ status: "approved" })).length,
      };
    }

    // This would call the send-approved logic
    const approved = await getEmailQueue({ status: "approved" });
    return {
      message: `Found ${approved.length} approved emails ready to send.`,
      note: "Email sending via Instantly will execute when API is fully connected.",
      count: approved.length,
    };
  },

  // ─── Automation Tools ───────────────────────────────────────────────────────

  run_daily_pipeline: async (input) => {
    const clientId = input.client_id as string | undefined;

    const run = await addAutomationRun({
      type: "daily_pipeline",
      status: "running",
      summary: "Starting daily pipeline...",
      triggeredBy: "frog",
    });

    try {
      const settings = await getSettings();
      if (settings.globalPaused) {
        await updateAutomationRun(run.id, {
          status: "failed",
          completedAt: new Date().toISOString(),
          summary: "System is globally paused",
        });
        return { error: "System is globally paused. Unpause first." };
      }

      const clients = await getClients();
      const activeClients = clientId
        ? clients.filter((c) => c.id === clientId && c.status === "active")
        : clients.filter((c) => c.status === "active");

      if (activeClients.length === 0) {
        await updateAutomationRun(run.id, {
          status: "completed",
          completedAt: new Date().toISOString(),
          summary: "No active clients to process",
        });
        return { message: "No active clients to process", runId: run.id };
      }

      let totalNewEmails = 0;
      let totalFollowUps = 0;
      const results: { client: string; newEmails: number; followUps: number }[] = [];

      for (const client of activeClients) {
        // Process follow-ups
        let followUps = 0;
        if (settings.followUpEnabled) {
          followUps = await processFollowUpsForClient(client, settings);
          totalFollowUps += followUps;
        }

        // Note: New prospect search requires APOLLO_API_KEY
        // For now we skip if not configured
        let newEmails = 0;
        if (process.env.APOLLO_API_KEY) {
          // Would process new prospects here
          newEmails = 0; // Placeholder until Apollo is wired
        }

        totalNewEmails += newEmails;
        results.push({ client: client.businessName, newEmails, followUps });
      }

      const summary = `Processed ${activeClients.length} clients: ${totalNewEmails} new emails, ${totalFollowUps} follow-ups`;
      await updateAutomationRun(run.id, {
        status: "completed",
        completedAt: new Date().toISOString(),
        summary,
      });

      await addActivity({
        type: "system",
        clientId: null,
        message: `Frog ran daily pipeline: ${summary}`,
      });

      return { success: true, runId: run.id, summary, results };
    } catch (err) {
      await updateAutomationRun(run.id, {
        status: "failed",
        completedAt: new Date().toISOString(),
        summary: `Error: ${err}`,
      });
      return { error: String(err), runId: run.id };
    }
  },

  update_automation_schedule: async (input) => {
    const updates: Record<string, unknown> = {};
    if (input.dailyPipelineEnabled !== undefined) updates.dailyPipelineEnabled = input.dailyPipelineEnabled;
    if (input.dailyPipelineTime !== undefined) updates.dailyPipelineTime = input.dailyPipelineTime;
    if (input.sendApprovedEnabled !== undefined) updates.sendApprovedEnabled = input.sendApprovedEnabled;
    if (input.sendApprovedInterval !== undefined) updates.sendApprovedInterval = input.sendApprovedInterval;

    const schedule = await updateAutomationSchedule(updates);
    return { success: true, schedule };
  },
};

// ─── Helper: Process follow-ups for a single client ──────────────────────────

async function processFollowUpsForClient(
  client: Client,
  settings: { followUpEnabled: boolean; followUpDelays: [number, number, number]; autoApproveEmails: boolean }
): Promise<number> {
  if (!settings.followUpEnabled) return 0;

  const now = new Date();
  const leads = await getLeads(client.id);

  const leadsNeedingFollowUp = leads.filter((lead: Lead) => {
    if (lead.status !== "emailed") return false;
    if (lead.sequenceComplete) return false;
    if (!lead.lastEmailedAt) return false;
    const step = lead.sequenceStep || 1;
    if (step >= 4) return false;
    const daysSince = Math.floor((now.getTime() - new Date(lead.lastEmailedAt).getTime()) / (1000 * 60 * 60 * 24));
    return daysSince >= settings.followUpDelays[step - 1];
  });

  if (leadsNeedingFollowUp.length === 0) return 0;

  let queued = 0;
  for (const lead of leadsNeedingFollowUp) {
    try {
      const nextStep = (lead.sequenceStep || 1) + 1;
      const emails = await getEmailQueue({ clientId: client.id });
      const originalEmail = emails.find((e) => e.leadEmail === lead.email && e.sequenceStep === 1);

      const email = await generateEmail({
        recipientName: lead.name.split(" ")[0],
        recipientCompany: lead.company,
        recipientJobTitle: lead.jobTitle,
        recipientIndustry: client.targetIndustry,
        senderBusinessName: client.businessName,
        senderOffer: client.offer,
        context: `Location: ${client.targetLocation}. Website: ${client.website || "N/A"}.`,
        sequenceStep: nextStep,
        originalSubject: originalEmail?.subject,
      });

      await addEmailToQueue({
        clientId: client.id,
        leadEmail: lead.email,
        leadName: lead.name,
        leadCompany: lead.company,
        leadJobTitle: lead.jobTitle,
        subject: email.subject,
        body: email.body,
        status: settings.autoApproveEmails ? "approved" : "pending",
        sequenceStep: nextStep,
      });

      queued++;
    } catch {
      continue;
    }
  }
  return queued;
}
