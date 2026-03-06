/**
 * LeadForge Client Campaign Runner
 *
 * For each active paying client:
 * 1. Finds NEW prospects via the active prospect provider (Apollo/Prospeo/Hunter)
 * 2. Sends FOLLOW-UP emails to existing leads who haven't replied
 * 3. Generates personalized emails via Claude (initial + follow-up sequences)
 * 4. Pushes to email queue for admin approval (or auto-approves if enabled)
 * 5. Approved emails are sent by send-approved.ts
 *
 * Follow-up sequence (4 emails over 14 days):
 *   Step 1 (Day 0):  Initial outreach — personalized cold email
 *   Step 2 (Day 3):  Follow-up #1 — different angle, quick insight
 *   Step 3 (Day 7):  Follow-up #2 — social proof, easy question
 *   Step 4 (Day 14): Break-up email — closing the loop
 *
 * Run: npm run run-campaigns
 * Schedule: daily via cron
 */

import {
  getClients, getLeads, addLead, updateLead, updateClient,
  getSettings, addActivity, addEmailToQueue, getEmailQueue,
} from "../src/lib/db";
import { searchProspects } from "../src/lib/prospect-provider";
import { generateEmail } from "../src/lib/claude";
import { runSafeguardCheck, handleProviderFailure } from "../src/lib/safeguards";
import type { Client, Lead, Settings } from "../src/lib/db";

function log(msg: string) {
  const ts = new Date().toISOString().slice(0, 19);
  console.log(`[${ts}] ${msg}`);
}

function daysBetween(dateStr: string, now: Date): number {
  return Math.floor((now.getTime() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24));
}

// ─── Follow-up processing ────────────────────────────────────────────────────

async function processFollowUps(
  client: Client,
  settings: Settings,
  autoApprove: boolean
): Promise<number> {
  if (!settings.followUpEnabled) return 0;

  const now = new Date();
  const leads = await getLeads(client.id);

  // Find leads that need follow-ups:
  // - status is "emailed" (haven't replied)
  // - sequenceStep < 4 (haven't completed the sequence)
  // - sequenceComplete is false
  // - enough days have passed since last email
  const leadsNeedingFollowUp = leads.filter((lead) => {
    if (lead.status !== "emailed") return false;
    if (lead.sequenceComplete) return false;
    if (!lead.lastEmailedAt) return false;

    const step = lead.sequenceStep || 1;
    if (step >= 4) return false; // Already sent all 4 emails

    // Check if enough days have passed for the next follow-up
    const daysSinceLastEmail = daysBetween(lead.lastEmailedAt, now);
    const delayNeeded = settings.followUpDelays[step - 1]; // delays[0] = after step 1, etc.

    return daysSinceLastEmail >= delayNeeded;
  });

  if (leadsNeedingFollowUp.length === 0) return 0;

  log(`  Follow-ups due: ${leadsNeedingFollowUp.length} leads`);

  let queued = 0;

  for (const lead of leadsNeedingFollowUp) {
    try {
      const nextStep = (lead.sequenceStep || 1) + 1;

      // Find the original email subject for thread continuity
      const previousEmails = await getEmailQueue({ clientId: client.id });
      const originalEmail = previousEmails.find(
        (e) => e.leadEmail === lead.email && e.sequenceStep === 1
      );

      // Generate follow-up email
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

      // Push to email queue
      await addEmailToQueue({
        clientId: client.id,
        leadEmail: lead.email,
        leadName: lead.name,
        leadCompany: lead.company,
        leadJobTitle: lead.jobTitle,
        subject: email.subject,
        body: email.body,
        status: autoApprove ? "approved" : "pending",
        sequenceStep: nextStep,
      });

      // Update lead sequence tracking
      await updateLead(lead.id, {
        sequenceStep: nextStep,
        lastEmailedAt: new Date().toISOString(),
        sequenceComplete: nextStep >= 4,
      });

      queued++;
      await new Promise((r) => setTimeout(r, 500));
    } catch (err) {
      log(`  Follow-up error for ${lead.email}: ${err}`);
      continue;
    }
  }

  if (queued > 0) {
    log(`  Queued ${queued} follow-up emails for ${client.businessName}`);
  }

  return queued;
}

// ─── New prospect processing ─────────────────────────────────────────────────

async function processNewProspects(
  client: Client,
  dailyLimit: number,
  autoApprove: boolean
): Promise<number> {
  // Get existing leads to avoid duplicates
  const existingLeads = await getLeads(client.id);
  const existingEmails = new Set(existingLeads.map((l) => l.email));

  // Find prospects via the active provider (with automatic failover)
  let providerName = process.env.PROSPECT_PROVIDER || "apollo";
  log(`  Searching ${providerName}: ${client.targetIndustry} in ${client.targetLocation}...`);

  let prospects;
  try {
    prospects = await searchProspects({
      industry: client.targetIndustry,
      location: client.targetLocation,
      companySize: client.targetCompanySize,
      jobTitles: Array.isArray(client.targetJobTitles)
        ? client.targetJobTitles
        : (client.targetJobTitles as unknown as string).split(",").map((t: string) => t.trim()),
      limit: dailyLimit * 2,
    });
  } catch (err) {
    log(`  Provider ${providerName} failed: ${err}. Attempting failover...`);
    const fallback = await handleProviderFailure(providerName, String(err));
    if (fallback) {
      log(`  Switched to ${fallback}. Retrying...`);
      providerName = fallback;
      prospects = await searchProspects({
        industry: client.targetIndustry,
        location: client.targetLocation,
        companySize: client.targetCompanySize,
        jobTitles: Array.isArray(client.targetJobTitles)
          ? client.targetJobTitles
          : (client.targetJobTitles as unknown as string).split(",").map((t: string) => t.trim()),
        limit: dailyLimit * 2,
      });
    } else {
      log(`  No fallback providers available. Skipping prospect search.`);
      return 0;
    }
  }

  // Filter out already emailed
  const fresh = prospects.filter((p) => p.email && !existingEmails.has(p.email));
  const toProcess = fresh.slice(0, dailyLimit);
  log(`  Found ${prospects.length} prospects, ${fresh.length} new, processing ${toProcess.length}`);

  if (toProcess.length === 0) {
    log("  No new prospects found. Skipping.");
    return 0;
  }

  let queued = 0;
  for (const prospect of toProcess) {
    try {
      // Generate personalized email via Claude (step 1 = initial)
      const email = await generateEmail({
        recipientName: prospect.name.split(" ")[0],
        recipientCompany: prospect.company,
        recipientJobTitle: prospect.jobTitle,
        recipientIndustry: client.targetIndustry,
        senderBusinessName: client.businessName,
        senderOffer: client.offer,
        context: `Location: ${client.targetLocation}. Website: ${client.website || "N/A"}.`,
        sequenceStep: 1,
      });

      // Push to email queue
      await addEmailToQueue({
        clientId: client.id,
        leadEmail: prospect.email,
        leadName: prospect.name,
        leadCompany: prospect.company,
        leadJobTitle: prospect.jobTitle,
        subject: email.subject,
        body: email.body,
        status: autoApprove ? "approved" : "pending",
        sequenceStep: 1,
      });

      // Save lead to DB
      await addLead({
        clientId: client.id,
        name: prospect.name,
        email: prospect.email,
        company: prospect.company,
        jobTitle: prospect.jobTitle,
        status: "found",
      });

      queued++;
      if (queued % 10 === 0) log(`  ${queued}/${toProcess.length} queued`);

      await new Promise((r) => setTimeout(r, 500));
    } catch (err) {
      log(`  Error: ${prospect.email}: ${err}`);
      continue;
    }
  }

  return queued;
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function runCampaignForClient(client: Client, settings: Settings) {
  log(`\n--- Processing: ${client.businessName} (${client.id}) ---`);

  const autoApprove = settings.autoApproveEmails;

  // Step 1: Process follow-ups for existing leads
  const followUpCount = await processFollowUps(client, settings, autoApprove);

  // Step 2: Find and email new prospects
  const newCount = await processNewProspects(client, settings.dailyEmailLimitPerClient, autoApprove);

  const totalQueued = followUpCount + newCount;

  // Update client stats
  if (newCount > 0) {
    await updateClient(client.id, {
      leadsGenerated: (client.leadsGenerated || 0) + newCount,
    });
  }

  // Log activity
  await addActivity({
    type: "email_generated",
    clientId: client.id,
    message: `Generated ${newCount} new + ${followUpCount} follow-up emails for ${client.businessName} (${autoApprove ? "auto-approved" : "pending review"})`,
    metadata: { newCount, followUpCount, autoApprove },
  });

  log(`Done: ${totalQueued} total emails (${newCount} new, ${followUpCount} follow-ups) for ${client.businessName}`);
}

async function main() {
  log("=== LeadForge Client Campaign Runner ===");
  log(`Provider: ${process.env.PROSPECT_PROVIDER || "apollo"}`);

  // Run safeguard check BEFORE campaigns
  log("Running safeguard checks...");
  const safeguardReport = await runSafeguardCheck();
  if (safeguardReport.actionsPerformed.length > 0) {
    log(`Safeguards performed ${safeguardReport.actionsPerformed.length} actions:`);
    safeguardReport.actionsPerformed.forEach((a) => log(`  → ${a}`));
  }
  if (safeguardReport.alerts.filter((a) => a.severity === "critical").length > 0) {
    log(`⚠ ${safeguardReport.alerts.filter((a) => a.severity === "critical").length} critical alerts generated`);
  }
  log("Safeguard check complete.");

  const settings = await getSettings();

  // Check global pause
  if (settings.globalPaused) {
    log("System is GLOBALLY PAUSED. Exiting.");
    await addActivity({
      type: "system",
      clientId: null,
      message: "Campaign runner skipped — system is globally paused",
    });
    return;
  }

  const clients = await getClients();
  const activeClients = clients.filter((c) => c.status === "active");

  log(`Active clients: ${activeClients.length}`);
  log(`Daily limit per client: ${settings.dailyEmailLimitPerClient}`);
  log(`Auto-approve: ${settings.autoApproveEmails}`);
  log(`Follow-ups: ${settings.followUpEnabled ? `enabled (delays: ${settings.followUpDelays.join(", ")} days)` : "disabled"}`);

  if (activeClients.length === 0) {
    log("No active clients. Nothing to do.");
    return;
  }

  for (const client of activeClients) {
    try {
      await runCampaignForClient(client, settings);
    } catch (err) {
      log(`Error with client ${client.businessName}: ${err}`);
      continue;
    }
  }

  await addActivity({
    type: "system",
    clientId: null,
    message: `Campaign runner completed for ${activeClients.length} clients`,
  });

  log("\n=== All clients processed ===");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
