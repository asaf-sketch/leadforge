/**
 * LeadForge Approved Email Sender
 *
 * Picks up approved emails from the queue and sends them via Instantly.ai.
 *
 * Run: npx tsx scripts/send-approved.ts
 * Schedule: every 15 minutes via cron (or on-demand after approvals)
 */

import { getEmailQueue, updateEmailQueueItem, getClients, updateClient, updateLead, getLeads, addActivity } from "../src/lib/db";
import { addLeadToCampaign, createCampaign, listCampaigns } from "../src/lib/instantly";
import type { Client } from "../src/lib/db";

function log(msg: string) {
  const ts = new Date().toISOString().slice(0, 19);
  console.log(`[${ts}] ${msg}`);
}

async function getOrCreateCampaign(client: Client): Promise<string> {
  const campaignName = `LF-${client.businessName.replace(/\s+/g, "-")}-${client.id.slice(0, 8)}`;
  const campaigns = await listCampaigns();
  const existing = campaigns.find((c: { name: string }) => c.name === campaignName);
  if (existing) return existing.id;

  const senderEmail = process.env.LEADFORGE_SENDER_EMAIL || "outreach@leadforge.ai";
  const campaignId = await createCampaign(campaignName, senderEmail);
  log(`Created campaign: ${campaignId}`);
  return campaignId;
}

async function main() {
  log("=== LeadForge Approved Email Sender ===");

  // Get all approved emails
  const approved = await getEmailQueue({ status: "approved" });
  log(`Found ${approved.length} approved emails to send`);

  if (approved.length === 0) {
    log("Nothing to send.");
    return;
  }

  // Get clients for campaign lookup
  const clients = await getClients();
  const campaignCache = new Map<string, string>();

  let sent = 0;
  let failed = 0;

  for (const email of approved) {
    try {
      const client = clients.find((c) => c.id === email.clientId);
      if (!client) {
        log(`  Skipping ${email.id}: client not found`);
        failed++;
        continue;
      }

      // Get or create campaign for this client
      let campaignId = campaignCache.get(client.id);
      if (!campaignId) {
        campaignId = await getOrCreateCampaign(client);
        campaignCache.set(client.id, campaignId);
      }

      // Add to Instantly
      await addLeadToCampaign(campaignId, {
        email: email.leadEmail,
        firstName: email.leadName.split(" ")[0],
        lastName: email.leadName.split(" ").slice(1).join(" "),
        companyName: email.leadCompany,
        variables: {
          subject: email.subject,
          body: email.body,
        },
      });

      // Mark as sent
      await updateEmailQueueItem(email.id, {
        status: "sent",
        sentAt: new Date().toISOString(),
      });

      // Update lead status and sequence tracking
      const leads = await getLeads(client.id);
      const lead = leads.find((l) => l.email === email.leadEmail);
      if (lead) {
        await updateLead(lead.id, {
          status: "emailed",
          sequenceStep: email.sequenceStep || 1,
          lastEmailedAt: new Date().toISOString(),
          sequenceComplete: (email.sequenceStep || 1) >= 4,
        });
      }

      // Update client email count
      await updateClient(client.id, {
        emailsSent: (client.emailsSent || 0) + 1,
      });

      sent++;
      if (sent % 10 === 0) log(`  ${sent}/${approved.length} sent`);

      // Rate limiting
      await new Promise((r) => setTimeout(r, 500));
    } catch (err) {
      log(`  Error sending ${email.id} to ${email.leadEmail}: ${err}`);
      failed++;
      continue;
    }
  }

  // Log activity
  await addActivity({
    type: "email_sent",
    clientId: null,
    message: `Sent ${sent} approved emails (${failed} failed)`,
    metadata: { sent, failed },
  });

  log(`\n=== Done: ${sent} sent, ${failed} failed ===`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
